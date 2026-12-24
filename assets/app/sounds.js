// The sound editor: wave, cut, copy, paste, ten effects, recording.
import { h, icon, btn, ib, sheet, toast } from './ui.js'
import { audioContext, wakeSound } from './engine.js'

export function toWav(data, rate) { // 16-bit mono
  const b = new ArrayBuffer(44 + data.length * 2), v = new DataView(b), s = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)))
  s(0, 'RIFF'); v.setUint32(4, 36 + data.length * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, data.length * 2, true)
  for (let i = 0; i < data.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, data[i])) * 32767, true)
  return new Uint8Array(b)
}
const mono = (buf) => { const a = buf.getChannelData(0); if (buf.numberOfChannels < 2) return a.slice(); const c = buf.getChannelData(1), o = new Float32Array(a.length); for (let i = 0; i < a.length; i++) o[i] = (a[i] + c[i]) / 2; return o }
const stretch = (d, k) => { const n = Math.max(1, Math.round(d.length / k)), o = new Float32Array(n); for (let i = 0; i < n; i++) { const p = i * k, j = Math.floor(p), f = p - j; o[i] = (d[j] ?? 0) * (1 - f) + (d[j + 1] ?? d[j] ?? 0) * f } return o }
const map = (f) => (d, rate) => { const o = new Float32Array(d.length); for (let i = 0; i < d.length; i++) o[i] = Math.max(-1, Math.min(1, f(d[i], i, d.length, rate))); return o }
const FX = {
  Faster: ['faster', (d) => stretch(d, 2 ** (4 / 12))], Slower: ['slower', (d) => stretch(d, 2 ** (-4 / 12))], Louder: ['louder', map((x) => x * 1.4)], Softer: ['softer', map((x) => x * 0.7)], Mute: ['silent', map(() => 0)],
  'Fade in': ['fadein', map((x, i, n) => x * i / n)], 'Fade out': ['fadeout', map((x, i, n) => x * (1 - i / n))], Reverse: ['reverse', (d) => d.slice().reverse()],
  Robot: ['robot', (d, rate) => { const o = new Float32Array(d.length), lag = Math.round(rate * 0.009); for (let i = 0; i < d.length; i++) o[i] = Math.max(-1, Math.min(1, d[i] * Math.sin(i / rate * 50 * 6.283) * 1.3 + (o[i - lag] ?? 0) * 0.35)); return o }],
  Echo: ['echo', (d, rate, whole) => { const lag = Math.round(rate * 0.18), o = new Float32Array(d.length + (whole ? lag * 4 : 0)); for (let i = 0; i < o.length; i++) o[i] = Math.max(-1, Math.min(1, (d[i] ?? 0) + (o[i - lag] ?? 0) * 0.5)); return o }],
}
let clip = null // copied piece: { data, rate }

export class SoundBoard {
  constructor(vm, changed) {
    this.vm = vm; this.changed = changed; this.past = []; this.next = []; this.cut = null; this.key = ''
    this.canvas = h('canvas.sw', { 'aria-label': 'Sound wave' }); this.head = h('i.sw-head', { hidden: true }); this.a = h('i.sw-end.a'); this.b = h('i.sw-end.b'); this.band = h('i.sw-band', { hidden: true }, this.a, this.b)
    this.name = h('input.field', { 'aria-label': 'Sound name', maxlength: 60, onchange: () => { const n = this.name.value.trim(); if (n) { this.vm.renameSound(this.index, n); this.changed(true) } }, onkeydown: (e) => e.key === 'Enter' && e.target.blur() })
    const t = (label, ic, f) => ib(label, ic, f, '', 21)
    this.undoB = t('Undo', 'undo', () => this.undo()); this.redoB = t('Redo', 'redo', () => this.undo(true)); this.pasteB = t('Paste', 'paste', () => this.paste()); this.trimB = btn('Delete', 'trash', () => this.remove()); this.keepB = btn('Keep only this', 'crop', () => this.keepOnly()); this.time = h('small.sw-time')
    this.wave = h('div.sw-wave', {}, this.canvas, this.band, this.head); this.playB = ib('Play', 'play', () => this.play(), 'sw-play', 34)
    this.el = h('div.sw-box', {}, h('div.sw-top', {}, this.name, h('span.sw-group', {}, this.undoB, this.redoB), h('span.sw-group', {}, t('Copy', 'copy', () => this.copy()), this.pasteB, t('Copy to a new sound', 'plus', () => this.copyNew())), h('span.sw-group', {}, this.trimB, this.keepB)), this.wave,
      h('div.sw-low', {}, this.playB, h('div.sw-fx', {}, Object.entries(FX).map(([n, [ic, f]]) => h('button', { type: 'button', onclick: () => this.effect(n, f) }, icon(ic, 26), h('span', {}, n))))), this.time)
    let from = null; const at = (e) => { const r = this.wave.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) }
    this.wave.addEventListener('pointerdown', (e) => { this.wave.setPointerCapture(e.pointerId); const p = at(e); from = e.target === this.a && this.cut ? this.cut[1] : e.target === this.b && this.cut ? this.cut[0] : p; if (from === p) { this.cut = null; this.mark() } })
    this.wave.addEventListener('pointermove', (e) => { if (from === null) return; const p = at(e); if (Math.abs(p - from) > 0.006 || this.cut) { this.cut = [Math.min(p, from), Math.max(p, from)]; this.mark() } }); this.wave.addEventListener('pointerup', () => { from = null })
    this.size = new ResizeObserver(() => this.draw()); this.size.observe(this.wave)
  }
  show(index) {
    const s = this.vm.editingTarget?.getSounds()[index], key = this.vm.editingTarget?.id + '|' + s?.soundId; this.index = index; if (!s) return false
    if (document.activeElement !== this.name) this.name.value = s.name
    if (key === this.key) return true
    this.key = key; this.stop(); this.past = []; this.next = []; this.cut = null; const b = this.vm.getSoundBuffer(index); this.rate = b?.sampleRate ?? 44100; this.data = b ? mono(b) : new Float32Array(1); this.draw(); this.mark(); return true
  }
  range() { const n = this.data.length; return this.cut ? [Math.round(this.cut[0] * n), Math.max(Math.round(this.cut[0] * n) + 1, Math.round(this.cut[1] * n))] : [0, n] }
  mark() { this.band.hidden = !this.cut; if (this.cut) { this.band.style.left = this.cut[0] * 100 + '%'; this.band.style.right = (1 - this.cut[1]) * 100 + '%' } this.trimB.disabled = this.keepB.disabled = !this.cut; this.undoB.disabled = !this.past.length; this.redoB.disabled = !this.next.length; this.pasteB.disabled = !clip; const [a, b] = this.range(); this.time.textContent = `${(this.data.length / this.rate).toFixed(2)} seconds${this.cut ? `, ${((b - a) / this.rate).toFixed(2)} marked` : ''}` }
  draw() {
    const w = Math.round(this.wave.clientWidth * devicePixelRatio), k = Math.round(this.wave.clientHeight * devicePixelRatio); if (!w || !k || !this.data) return
    this.canvas.width = w; this.canvas.height = k; const g = this.canvas.getContext('2d'), n = Math.floor(w / (5 * devicePixelRatio)), d = this.data, st = d.length / n, grad = g.createLinearGradient(0, 0, w, 0); grad.addColorStop(0, '#7F5DF9'); grad.addColorStop(1, '#FF6AC6'); g.fillStyle = grad
    for (let i = 0; i < n; i++) { let m = 0; for (let j = Math.floor(i * st), e = Math.floor((i + 1) * st), q = Math.max(1, Math.floor((e - j) / 60)); j < e; j += q) m = Math.max(m, Math.abs(d[j])); const y = Math.max(2 * devicePixelRatio, m ** 0.75 * k * 0.92); g.beginPath(); g.roundRect((i + 0.18) * w / n, (k - y) / 2, 0.64 * w / n, y, 3 * devicePixelRatio); g.fill() }
  }
  set(data, rate = this.rate, note = true) { // the new wave becomes the sound
    this.stop(); if (note) { this.past.push([this.data, this.rate]); if (this.past.length > 40) this.past.shift(); this.next = [] }
    if (data.length * 2 > 9e6 && rate > 22050) { data = stretch(data, rate / 22050); rate = 22050 } if (!data.length) data = new Float32Array(1)
    this.data = data; this.rate = rate; const c = audioContext(), b = c.createBuffer(1, data.length, rate); b.copyToChannel(data, 0); this.vm.updateSoundBuffer(this.index, b, toWav(data, rate)); this.key = this.vm.editingTarget.id + '|' + this.vm.editingTarget.getSounds()[this.index].soundId; this.draw(); this.mark(); this.changed()
  }
  undo(redo) { const from = redo ? this.next : this.past, to = redo ? this.past : this.next, s = from.pop(); if (!s) return; to.push([this.data, this.rate]); this.cut = null; this.set(s[0], s[1], false); this.mark() }
  join(...parts) { const o = new Float32Array(parts.reduce((n, p) => n + p.length, 0)); let i = 0; for (const p of parts) { o.set(p, i); i += p.length } return o }
  effect(name, f) { const [a, b] = this.range(), d = this.data, mid = f(d.slice(a, b), this.rate, !this.cut); const whole = this.join(d.slice(0, a), mid, d.slice(b)); if (this.cut) this.cut = [a / whole.length, (a + mid.length) / whole.length]; this.set(whole); this.play() }
  remove() { if (!this.cut) return; const [a, b] = this.range(); const d = this.join(this.data.slice(0, a), this.data.slice(b)); this.cut = null; this.set(d) }
  keepOnly() { if (!this.cut) return; const [a, b] = this.range(), d = this.data.slice(a, b); this.cut = null; this.set(d) }
  copy() { const [a, b] = this.range(); clip = { data: this.data.slice(a, b), rate: this.rate }; toast('Copied', 'copy'); this.mark() }
  paste() { if (!clip) return; const piece = clip.rate === this.rate ? clip.data : stretch(clip.data, clip.rate / this.rate), [a, b] = this.cut ? this.range() : [this.data.length, this.data.length], d = this.join(this.data.slice(0, a), piece, this.data.slice(b)); this.cut = [a / d.length, (a + piece.length) / d.length]; this.set(d) }
  copyNew() { const [a, b] = this.range(); addWave(this.vm, this.data.slice(a, b), this.rate, this.name.value || 'sound').then(() => this.changed(true, true)) }
  play() {
    if (this.src) return this.stop()
    wakeSound(); const c = audioContext(), [a, b] = this.range(), buf = c.createBuffer(1, Math.max(1, b - a), this.rate), s = c.createBufferSource(); buf.copyToChannel(this.data.slice(a, b), 0); s.buffer = buf; s.connect(c.destination); s.onended = () => { if (this.src === s) this.stop() }; s.start(); this.src = s; this.playB.replaceChildren(icon('stop', 34)); this.head.hidden = false
    const t0 = c.currentTime, go = () => { if (this.src !== s) return; const p = Math.min(1, (c.currentTime - t0) * this.rate / (b - a)); this.head.style.left = (a + p * (b - a)) / this.data.length * 100 + '%'; requestAnimationFrame(go) }; go()
  }
  stop() { const s = this.src; this.src = null; try { s?.stop() } catch { /* over */ } this.head.hidden = true; this.playB.replaceChildren(icon('play', 34)) }
  dispose() { this.stop(); this.size.disconnect() }
}
export async function addWave(vm, data, rate, name) { const st = vm.runtime.storage, at = st.createAsset(st.AssetType.Sound, 'wav', toWav(data, rate), null, true); return vm.addSound({ name, asset: at, assetId: at.assetId, md5: at.assetId + '.wav', md5ext: at.assetId + '.wav', dataFormat: 'wav', format: '', rate, sampleCount: data.length }) }
export async function addAudioFile(vm, file) { const b = await audioContext().decodeAudioData(await file.arrayBuffer()); let d = mono(b), r = b.sampleRate; if (d.length * 2 > 9e6 && r > 22050) { d = stretch(d, r / 22050); r = 22050 } return addWave(vm, d, r, file.name.replace(/\.\w+$/, '').slice(0, 40) || 'sound') }

export const record = () => new Promise((done) => { // the microphone; answers { data, rate } or null
  let out = null, rec = null, stream = null, wave = null, raf = 0; const c = audioContext(), bars = h('div.rec-bars', {}, Array.from({ length: 32 }, () => h('i'))), note = h('p', {}, 'Press the red button and speak.'), big = h('button.rec-go', { type: 'button', 'aria-label': 'Record', onclick: () => (rec ? rec.stop() : start()) })
  const hear = btn('Listen', 'play', () => { const s = c.createBufferSource(); s.buffer = wave; s.connect(c.destination); s.start() }), save = btn('Save', 'check', () => { let d = mono(wave), a = 0, b = d.length; while (a < b && Math.abs(d[a]) < 0.012) a++; while (b > a && Math.abs(d[b - 1]) < 0.012) b--; d = d.slice(Math.max(0, a - 800), Math.min(d.length, b + 1600)); out = { data: d, rate: wave.sampleRate }; w.close() }, 'main'); hear.disabled = save.disabled = true
  const w = sheet('Record a sound', h('div.rec', {}, bars, big, note, h('div.row.end', {}, hear, save)), 'small'); w.el.addEventListener('close', () => { cancelAnimationFrame(raf); if (rec?.state === 'recording') { rec.onstop = null; rec.stop() } stream?.getTracks().forEach((t) => t.stop()); done(out) })
  async function start() {
    wakeSound(); try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }) } catch { note.textContent = 'The microphone is not allowed here.'; return }
    const parts = [], an = c.createAnalyser(); an.fftSize = 256; c.createMediaStreamSource(stream).connect(an); const f = new Uint8Array(an.frequencyBinCount), go = () => { an.getByteFrequencyData(f); [...bars.children].forEach((b, i) => { b.style.height = 6 + f[i * 2] / 255 * 78 + 'px' }); raf = requestAnimationFrame(go) }; go()
    rec = new MediaRecorder(stream); rec.ondataavailable = (e) => parts.push(e.data); rec.onstop = async () => { cancelAnimationFrame(raf); big.classList.remove('on'); stream.getTracks().forEach((t) => t.stop()); rec = null; try { wave = await c.decodeAudioData(await new Blob(parts).arrayBuffer()); hear.disabled = save.disabled = false; note.textContent = `${wave.duration.toFixed(1)} seconds. Press again to record a new one.` } catch { note.textContent = 'That did not work. Try once more.' } }
    rec.start(); big.classList.add('on'); note.textContent = 'Recording. Press again to stop.'
  }
})
