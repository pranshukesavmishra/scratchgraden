// The spoken form of a piece of text. The recordings are made from exactly this,
// so the page and tools/voice must share it.
const NAMES = [[/<touching \[?([^\]?>]+)\]?\s*\?>/g, 'touching $1'], [/<key \[?([^\]>]+)\]? pressed\?>/g, 'key $1 pressed']]
export function spoken(t) {
  let s = us(t).replace(/\*\*/g, '').replace(/`([^`]*)`/g, '$1')
  for (const [a, b] of NAMES) s = s.replace(a, b)
  return s.replace(/->|→/g, ', then ').replace(/>\s*(\d)/g, 'is more than $1').replace(/<\s*(\d)/g, 'is less than $1').replace(/(\w)\s*=\s*(\w)/g, '$1 equals $2')
    .replace(/[\[\]<>{}#_]/g, ' ').replace(/\(\s*\)/g, ' ').replace(/ [-—–] /g, ', ').replace(/\.\.\.|…/g, ', ').replace(/%/g, ' percent').replace(/\bvs\b\.?/g, 'versus').replace(/(\d)\s*×\s*(\d)/g, '$1 times $2').replace(/×\s*(\d)/g, 'times $1').replace(/\s*\/\s*/g, ' or ').replace(/ \* /g, ' times ').replace(/ \+ /g, ' plus ')
    .replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').replace(/\s+([,.?!:])/g, '$1').replace(/,\s*,/g, ',').replace(/\s+/g, ' ').trim()
}
// First sentence only: the screen shows few words, the voice says the rest.
export const short = (t) => { const s = String(t ?? '').replace(/\*\*/g, '').replace(/`/g, ''); return (s.match(/^.*?[.?!](?=\s|$)/)?.[0] ?? s) }
export const PHRASES = {
  right: ['Yes! That is right.', 'You got it!', 'Great thinking!', 'Exactly right!'],
  wrong: ['Not quite. Here is why.', 'Good try. Listen to this.', 'Almost! Let us look again.'],
  pass: 'You passed! Now build it for real.', retry: 'Nice effort. Look at the blocks once more, then try again.',
  learned: 'You know the idea. Now test yourself.', built: 'You built it! That is a whole session done.', start: 'Press the green flag to see it run.', check: 'Check your work, then go to the next step.', hello: 'Welcome to Scratch Academy! What will you make today?',
}
// American spelling for every text of the course.
const US = [[/\b([Cc])olour/g, '$1olor'], [/\bMaths\b/g, 'Math'], [/\bmaths\b/g, 'math'], [/\b([Pp])ractis(e|ing|ed)\b/g, '$1ractic$2'], [/\b([Cc])entre\b/g, '$1enter'], [/\b([Aa])nticlockwise\b/g, '$1ounterclockwise'], [/\b([Ff])avourite/g, '$1avorite'], [/\b([Bb])ehaviour/g, '$1ehavior'], [/\b([Oo])rganise/g, '$1rganize'], [/\b([Rr])ecognise/g, '$1ecognize'], [/\b([Aa])nalyse/g, '$1nalyze'], [/\b([Gg])rey\b/g, '$1ray'], [/\b([Hh])onour/g, '$1onor'], [/\b([Rr])andomise/g, '$1andomize'], [/\b([Cc])ustomise/g, '$1ustomize'], [/for ever\b/g, 'forever'], [/\b([Nn])eighbour/g, '$1eighbor']]
// Pictures come from the icon set, never from emoji.
const EMOJI = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D\u{E0000}-\u{E007F}]/gu
export const us = (t) => US.reduce((s, [a, b]) => s.replace(a, b), String(t ?? '').replace(EMOJI, '')).replace(/\bAounter/g, 'Counter').replace(/\baounter/g, 'counter')
