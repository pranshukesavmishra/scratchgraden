// The Scratch engine (vendor/scratch) wired to a stage canvas and a block workspace.
import { asset, has } from './library.js'

const vendor = new URL('../vendor/scratch/', import.meta.url).href
let ready = null
const script = (name) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = vendor + name; s.async = false; s.onload = ok; s.onerror = () => no(new Error(name)); document.head.append(s) })
export const loadEngine = (withBlocks = true) => {
  ready ??= Promise.all(['vm.js', 'render.js', 'storage.js', 'svg.js', 'audio.js'].map(script)).catch((e) => { ready = null; throw e })
  return withBlocks ? ready.then(() => window.Blockly ?? script('blocks.js')) : ready
}

let sound = null
export function createMachine(canvas, { audio = true } = {}) {
  const { VirtualMachine, ScratchRender, ScratchStorage, ScratchSVGRenderer, AudioEngine } = window
  const vm = new VirtualMachine()
  const storage = new (ScratchStorage.ScratchStorage ?? ScratchStorage)()
  storage.addHelper({ load: async (type, id, format) => { const d = await asset(`${id}.${format}`); return d && new storage.Asset(type, id, format, d) } }, 200)
  vm.attachStorage(storage)
  const renderer = new (ScratchRender.default ?? ScratchRender)(canvas, -240, 240, -180, 180)
  renderer.setUseHighQualityRender?.(true)
  vm.attachRenderer(renderer)
  vm.attachV2BitmapAdapter(new ScratchSVGRenderer.BitmapAdapter())
  if (audio) try { sound ??= new (AudioEngine.default ?? AudioEngine)(); vm.attachAudioEngine(sound) } catch { /* no sound on this device */ }
  vm.setCompatibilityMode(true)
  return vm
}
export const audioContext = () => sound?.audioContext ?? (plain ??= new (window.AudioContext ?? window.webkitAudioContext)())
let plain = null
export const wakeSound = () => { const c = sound?.audioContext; if (c?.state === 'suspended') c.resume() }
/* "speak" uses the voice of this device, so it works without an outside service. */
const VOICE = { ALTO: [1, 1, /female|samantha|zira|google us/i], TENOR: [0.85, 1, /male|daniel|alex|david/i], SQUEAK: [1.9, 1.15], GIANT: [0.35, 0.85], KITTEN: [1.8, 1] }
export function ownVoice(vm) {
  const R = vm.runtime, op = 'text2speech_speakAndWaitBlock'; if (!R._primitives[op] || R._primitives[op].own) return
  R._primitives[op] = (a, u) => new Promise((done) => {
    const say = window.speechSynthesis; if (!say) return done(); const id = u.target.getCustomState?.('Scratch.text2speech')?.voiceId ?? 'ALTO', v = VOICE[id] ?? VOICE.ALTO; let text = String(a.WORDS).slice(0, 128); if (id === 'KITTEN') text = text.replace(/\S+/g, 'meow')
    const s = new SpeechSynthesisUtterance(text); s.pitch = v[0]; s.rate = v[1]; s.lang = R.getTargetForStage()?.textToSpeechLanguage || 'en-US'; s.volume = u.target.volume / 100; const all = say.getVoices().filter((x) => x.lang.startsWith(s.lang.slice(0, 2))); s.voice = (v[2] && all.find((x) => v[2].test(x.name))) || all[0] || null
    const end = () => { clearTimeout(t); done() }, t = setTimeout(end, 1500 + text.length * 160); s.onend = s.onerror = end; say.speak(s)
  }); R._primitives[op].own = true
}

export function blankProject(sprite, backdrop) {
  const stage = { isStage: true, name: 'Stage', variables: {}, lists: {}, broadcasts: {}, blocks: {}, comments: {}, currentCostume: 0, costumes: backdrop, sounds: [], volume: 100, layerOrder: 0, tempo: 60, videoTransparency: 50, videoState: 'on', textToSpeechLanguage: null }
  const one = { isStage: false, name: sprite.name, variables: {}, lists: {}, broadcasts: {}, blocks: {}, comments: {}, currentCostume: 0, costumes: sprite.costumes, sounds: sprite.sounds, volume: 100, layerOrder: 1, visible: true, x: 0, y: 0, size: 100, direction: 90, draggable: false, rotationStyle: 'all around' }
  return { targets: [stage, one], monitors: [], extensions: [], meta: { semver: '3.0.0', vm: '4.8.0', agent: '' } }
}

/* ---- Block workspace ---- */
const num = (n, v, type = 'math_number') => `<value name="${n}"><shadow type="${type}"><field name="NUM">${v}</field></shadow></value>`
const text = (n, v) => `<value name="${n}"><shadow type="text"><field name="TEXT">${v}</field></shadow></value>`
const menu = (n, type, field, v) => `<value name="${n}"><shadow type="${type}">${field ? `<field name="${field}">${v}</field>` : ''}</shadow></value>`
const b = (type, inner = '') => `<block type="${type}">${inner}</block>`
const mon = (id, type, inner = '') => `<block id="${id}" type="${type}">${inner}</block>`
const gap = '<sep gap="36"/>'
const esc = (s) => String(s).replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c])

function toolbox(vm) {
  const t = vm.editingTarget, stage = !t || t.isStage, id = t?.id ?? '', p = (n) => (t ? `${id}_${n}` : n)
  const x = t && !stage ? Math.round(t.x) : 0, y = t && !stage ? Math.round(t.y) : 0
  const costumes = t?.getCostumes() ?? [], sounds = t?.getSounds() ?? [], backs = vm.runtime.getTargetForStage()?.getCostumes() ?? []
  const last = (a) => esc(a.length ? a[a.length - 1].name : '')
  const C = (name, idn, colour, second, inner, extra = '') => `<category name="${name}" id="${idn}" colour="${colour}" secondaryColour="${second}" ${extra}>${inner}</category>`
  const motion = stage ? '<label text="The stage does not move"/>' :
    b('motion_movesteps', num('STEPS', 10)) + b('motion_turnright', num('DEGREES', 15)) + b('motion_turnleft', num('DEGREES', 15)) + gap +
    b('motion_goto', menu('TO', 'motion_goto_menu')) + b('motion_gotoxy', num('X', x) + num('Y', y)) + b('motion_glideto', num('SECS', 1) + menu('TO', 'motion_glideto_menu')) + b('motion_glidesecstoxy', num('SECS', 1) + num('X', x) + num('Y', y)) + gap +
    b('motion_pointindirection', num('DIRECTION', 90, 'math_angle')) + b('motion_pointtowards', menu('TOWARDS', 'motion_pointtowards_menu')) + gap +
    b('motion_changexby', num('DX', 10)) + b('motion_setx', num('X', x)) + b('motion_changeyby', num('DY', 10)) + b('motion_sety', num('Y', y)) + gap +
    b('motion_ifonedgebounce') + b('motion_setrotationstyle') + gap + mon(p('xposition'), 'motion_xposition') + mon(p('yposition'), 'motion_yposition') + mon(p('direction'), 'motion_direction')
  const looks = (stage ? '' : b('looks_sayforsecs', text('MESSAGE', 'Hello!') + num('SECS', 2)) + b('looks_say', text('MESSAGE', 'Hello!')) + b('looks_thinkforsecs', text('MESSAGE', 'Hmm...') + num('SECS', 2)) + b('looks_think', text('MESSAGE', 'Hmm...')) + gap + b('looks_switchcostumeto', menu('COSTUME', 'looks_costume', 'COSTUME', last(costumes))) + b('looks_nextcostume')) +
    b('looks_switchbackdropto', menu('BACKDROP', 'looks_backdrops', 'BACKDROP', last(backs))) + (stage ? b('looks_switchbackdroptoandwait', menu('BACKDROP', 'looks_backdrops', 'BACKDROP', last(backs))) : '') + b('looks_nextbackdrop') + gap +
    (stage ? '' : b('looks_changesizeby', num('CHANGE', 10)) + b('looks_setsizeto', num('SIZE', 100)) + gap) + b('looks_changeeffectby', num('CHANGE', 25)) + b('looks_seteffectto', num('VALUE', 0)) + b('looks_cleargraphiceffects') + gap +
    (stage ? '' : b('looks_show') + b('looks_hide') + gap + b('looks_gotofrontback') + b('looks_goforwardbackwardlayers', num('NUM', 1, 'math_integer')) + gap + mon(p('costumenumbername'), 'looks_costumenumbername') + mon(p('size'), 'looks_size')) + mon('backdropnumbername', 'looks_backdropnumbername')
  const snd = b('sound_playuntildone', menu('SOUND_MENU', 'sound_sounds_menu', 'SOUND_MENU', last(sounds))) + b('sound_play', menu('SOUND_MENU', 'sound_sounds_menu', 'SOUND_MENU', last(sounds))) + b('sound_stopallsounds') + gap + b('sound_changeeffectby', num('VALUE', 10)) + b('sound_seteffectto', num('VALUE', 100)) + b('sound_cleareffects') + gap + b('sound_changevolumeby', num('VOLUME', -10)) + b('sound_setvolumeto', num('VOLUME', 100)) + mon(p('volume'), 'sound_volume')
  const events = b('event_whenflagclicked') + b('event_whenkeypressed') + b(stage ? 'event_whenstageclicked' : 'event_whenthisspriteclicked') + b('event_whenbackdropswitchesto') + b('event_whengreaterthan', num('VALUE', 10)) + gap + b('event_whenbroadcastreceived') + b('event_broadcast', menu('BROADCAST_INPUT', 'event_broadcast_menu')) + b('event_broadcastandwait', menu('BROADCAST_INPUT', 'event_broadcast_menu'))
  const control = b('control_wait', num('DURATION', 1, 'math_positive_number')) + gap + b('control_repeat', num('TIMES', 10, 'math_whole_number')) + b('control_forever') + gap + b('control_if') + b('control_if_else') + b('control_wait_until') + b('control_repeat_until') + gap + b('control_stop') + gap + (stage ? '' : b('control_start_as_clone')) + b('control_create_clone_of', menu('CLONE_OPTION', 'control_create_clone_of_menu')) + (stage ? '' : b('control_delete_this_clone'))
  const sensing = (stage ? '' : b('sensing_touchingobject', menu('TOUCHINGOBJECTMENU', 'sensing_touchingobjectmenu')) + b('sensing_touchingcolor', '<value name="COLOR"><shadow type="colour_picker"/></value>') + b('sensing_coloristouchingcolor', '<value name="COLOR"><shadow type="colour_picker"/></value><value name="COLOR2"><shadow type="colour_picker"/></value>') + b('sensing_distanceto', menu('DISTANCETOMENU', 'sensing_distancetomenu')) + gap) +
    b('sensing_askandwait', text('QUESTION', "What's your name?")) + mon('answer', 'sensing_answer') + gap + b('sensing_keypressed', menu('KEY_OPTION', 'sensing_keyoptions')) + b('sensing_mousedown') + b('sensing_mousex') + b('sensing_mousey') + gap + (stage ? '' : b('sensing_setdragmode') + gap) + mon('loudness', 'sensing_loudness') + gap + mon('timer', 'sensing_timer') + b('sensing_resettimer') + gap + b('sensing_of', menu('OBJECT', 'sensing_of_object_menu')) + mon('current', 'sensing_current') + b('sensing_dayssince2000') + gap + b('sensing_username')
  const two = (a, c, u = '', v = '') => (u === '' ? text : num)(a, u) + (v === '' ? text : num)(c, v)
  const ops = ['add', 'subtract', 'multiply', 'divide'].map((o) => b('operator_' + o, num('NUM1', '') + num('NUM2', ''))).join('') + gap + b('operator_random', num('FROM', 1) + num('TO', 10)) + gap + b('operator_gt', text('OPERAND1', '') + text('OPERAND2', 50)) + b('operator_lt', text('OPERAND1', '') + text('OPERAND2', 50)) + b('operator_equals', text('OPERAND1', '') + text('OPERAND2', 50)) + gap + b('operator_and') + b('operator_or') + b('operator_not') + gap +
    b('operator_join', text('STRING1', 'apple ') + text('STRING2', 'banana')) + b('operator_letter_of', num('LETTER', 1, 'math_whole_number') + text('STRING', 'apple')) + b('operator_length', text('STRING', 'apple')) + b('operator_contains', text('STRING1', 'apple') + text('STRING2', 'a')) + gap + b('operator_mod', num('NUM1', '') + num('NUM2', '')) + b('operator_round', num('NUM', '')) + b('operator_mathop', num('NUM', ''))
  const extra = vm.runtime.getBlocksXML(t).map((c) => c.xml).join('')
  return `<xml style="display:none">${C('Motion', 'motion', '#4C97FF', '#3373CC', motion)}${C('Looks', 'looks', '#9966FF', '#774DCB', looks)}${C('Sound', 'sound', '#CF63CF', '#BD42BD', snd)}${C('Events', 'events', '#FFBF00', '#CC9900', events)}${C('Control', 'control', '#FFAB19', '#CF8B17', control)}${C('Sensing', 'sensing', '#5CB1D6', '#2E8EB8', sensing)}${C('Operators', 'operators', '#59C059', '#389438', ops)}${C('Variables', 'variables', '#FF8C1A', '#DB6E00', '', 'custom="VARIABLE"')}${C('My Blocks', 'myBlocks', '#FF6680', '#FF4D6A', '', 'custom="PROCEDURE"')}${extra}</xml>`
}

const current = { vm: null, ask: null, name: null, pick: null } // the workspace on screen now
let menusDone = false
function liveMenus(B) { // menus that list this project's own sprites, costumes, sounds and backdrops
  if (menusDone) return
  menusDone = true
  const vm = () => current.vm
  const names = (list) => (list.length ? list.map((x) => [x.name, x.name]) : [['', '']])
  const others = () => vm().runtime.targets.filter((t) => t.isOriginal && !t.isStage && t.id !== vm().editingTarget?.id).map((t) => [t.getName(), t.getName()])
  const drop = (type, field, options, kind) => { B.Blocks[type].init = function () { const c = B.Colours[kind]; this.jsonInit({ message0: '%1', args0: [{ type: 'field_dropdown', name: field, options }], colour: c.secondary, colourSecondary: c.secondary, colourTertiary: c.tertiary, extensions: ['output_string'] }) } }
  drop('sound_sounds_menu', 'SOUND_MENU', () => names(vm().editingTarget?.getSounds() ?? []), 'sounds')
  drop('looks_costume', 'COSTUME', () => names(vm().editingTarget?.getCostumes() ?? []), 'looks')
  const backs = () => names(vm().runtime.getTargetForStage()?.getCostumes() ?? [])
  drop('looks_backdrops', 'BACKDROP', () => [...backs(), ['next backdrop', 'next backdrop'], ['previous backdrop', 'previous backdrop'], ['random backdrop', 'random backdrop']], 'looks')
  B.Blocks.event_whenbackdropswitchesto.init = function () { this.jsonInit({ message0: 'when backdrop switches to %1', args0: [{ type: 'field_dropdown', name: 'BACKDROP', options: backs }], category: B.Categories.event, extensions: ['colours_event', 'shape_hat'] }) }
  const mouse = ['mouse-pointer', '_mouse_'], anywhere = ['random position', '_random_'], edge = ['edge', '_edge_']
  drop('motion_goto_menu', 'TO', () => [anywhere, mouse, ...others()], 'motion')
  drop('motion_glideto_menu', 'TO', () => [anywhere, mouse, ...others()], 'motion')
  drop('motion_pointtowards_menu', 'TOWARDS', () => [mouse, ['random direction', '_random_'], ...others()], 'motion')
  drop('sensing_touchingobjectmenu', 'TOUCHINGOBJECTMENU', () => [mouse, edge, ...others()], 'sensing')
  drop('sensing_distancetomenu', 'DISTANCETOMENU', () => [mouse, ...others()], 'sensing')
  drop('sensing_of_object_menu', 'OBJECT', () => [['Stage', '_stage_'], ...vm().runtime.targets.filter((t) => t.isOriginal && !t.isStage).map((t) => [t.getName(), t.getName()])], 'sensing')
  drop('control_create_clone_of_menu', 'CLONE_OPTION', () => (vm().editingTarget?.isStage ? others() : [['myself', '_myself_'], ...others()]), 'control')
  B.Blocks.sensing_of.init = function () {
    this.jsonInit({ message0: '%1 of %2', args0: [{ type: 'field_dropdown', name: 'PROPERTY', options: () => [['x position', 'x position'], ['y position', 'y position'], ['direction', 'direction'], ['costume #', 'costume #'], ['costume name', 'costume name'], ['size', 'size'], ['volume', 'volume'], ['backdrop #', 'backdrop #'], ['backdrop name', 'backdrop name'], ...vm().runtime.targets.filter((t) => t.isOriginal).flatMap((t) => Object.values(t.variables).filter((v) => v.type === '').map((v) => [v.name, v.name]))] }, { type: 'input_value', name: 'OBJECT' }], output: true, category: B.Categories.sensing, outputShape: B.OUTPUT_SHAPE_ROUND, extensions: ['colours_sensing'] })
  }
  B.VerticalFlyout.getCheckboxState = (id) => { const m = vm().runtime.monitorBlocks._blocks[id]; return m ? m.isMonitored : false }
  B.FlyoutExtensionCategoryHeader.getExtensionState = () => 'ready'
  B.FieldNote && (B.FieldNote.playNote_ = (n, ext) => vm().runtime.emit('PLAY_NOTE', n, ext))
  if (B.FieldColourSlider) B.FieldColourSlider.activateEyedropper_ = (done) => current.pick?.().then((c) => c && done(c))
  B.prompt = (message, value, done, title, type) => { // new or renamed variables, lists and messages
    const rename = value !== '' && value !== undefined, msg = type === B.BROADCAST_MESSAGE_VARIABLE_TYPE, stage = vm().editingTarget?.isStage, R = vm().runtime
    current.name({ title: title || message, message: title ? message : '', value, scope: !rename && !msg && !stage, ok: rename ? 'Rename' : 'OK', taken: (n, all) => (all ? R.getAllVarNamesOfType(type) : Object.values(vm().editingTarget.variables).filter((x) => x.type === type).map((x) => x.name).concat(Object.values(R.getTargetForStage().variables).filter((x) => x.type === type).map((x) => x.name))).some((x) => x.toLowerCase() === n.toLowerCase()) }).then((r) => r && done(r.name, R.getAllVarNamesOfType(type), { scope: r.scope, isCloud: false }))
  }
  B.alert = (m, done) => { current.ask({ title: m, only: true }).then(() => done?.()) }
  B.confirm = (m, done) => { current.ask({ title: m, yes: true }).then((v) => done(v !== null)) }
}

function colours(B, dark) {
  const c = B.Colours
  Object.assign(c, { workspace: dark ? '#131A26' : '#FFFFFF', flyout: dark ? '#18203A' : '#F7F4FF', toolbox: dark ? '#131A26' : '#FFFFFF', toolboxSelected: dark ? '#2A2350' : '#EDE6FF', toolboxText: dark ? '#CFC6E6' : '#4A3B70', scrollbar: dark ? '#3A3566' : '#D6CCEE', scrollbarHover: '#8E6BF0', insertionMarker: dark ? '#FFFFFF' : '#000000', stackGlow: '#FFD84D', replacementGlow: '#FFFFFF' })
}

export const media = vendor + 'media/'
export class Blocks {
  constructor(vm, host, { ask, name, pick, block }) {
    const B = window.Blockly
    this.vm = vm; this.B = B; this.host = host; Object.assign(current, { vm, ask, name, pick })
    colours(B, document.documentElement.dataset.theme !== 'light')
    liveMenus(B)
    const small = matchMedia('(max-width: 820px)').matches
    this.ws = B.inject(host, { media, toolbox: toolbox(vm), zoom: { controls: true, wheel: true, startScale: small ? 0.62 : 0.72, minScale: 0.3, maxScale: 2 }, grid: { spacing: 40, length: 2, colour: document.documentElement.dataset.theme === 'light' ? '#E3DBF7' : '#2A2140' }, comments: true, collapse: false, sounds: false })
    this.small = small
    if (small) { // phones: the block list opens when a colour is tapped and closes after a drag
      const fly = this.ws.getFlyout(), rect = fly.getClientRect.bind(fly)
      let kept = null
      fly.getClientRect = () => { if (this.shown !== false) return (kept = rect()); const r = kept?.clone?.(); if (r) r.width -= fly.getWidth(); return r ?? null }
      this.list = (on) => { this.shown = on; fly.setVisible(on); fly.scrollbar_?.setVisible?.(on); host.classList.toggle('list-open', on) }
      host.querySelector('.blocklyToolboxDiv')?.addEventListener('click', () => this.list(true))
      this.ws.addChangeListener((e) => { if (e.type === 'endDrag') this.list(false) })
      const pulling = (e) => { if (this.shown === false || !this.ws.isDragging()) return; const r = host.getBoundingClientRect(); if (e.clientX < r.left + 74) return; this.list(false); (this.ws.recordDeleteAreas_ ?? this.ws.recordCachedAreas)?.call(this.ws) }
      document.addEventListener('pointermove', pulling); document.addEventListener('mousemove', pulling); this.unpull = () => { document.removeEventListener('pointermove', pulling); document.removeEventListener('mousemove', pulling) }
      host.addEventListener('pointerdown', (e) => { if (e.target.classList?.contains('blocklyMainBackground')) this.list(false) }, true)
    }
    this.ws.registerToolboxCategoryCallback('VARIABLE', B.DataCategory)
    B.Procedures.externalProcedureDefCallback = (mutation, done) => block(B, mutation, media, this.ws).then((m) => { if (m) done(m); this.refresh(); if (m) this.category('myBlocks') })
    this.ws.addChangeListener(vm.blockListener)
    this.ws.getFlyout().getWorkspace().addChangeListener(vm.flyoutBlockListener)
    this.ws.getFlyout().getWorkspace().addChangeListener(vm.monitorBlockListener)
    const on = (e, f) => { vm.on(e, f); this.off.push(() => vm.removeListener(e, f)) }
    this.off = []
    on('workspaceUpdate', (d) => this.load(d.xml))
    on('SCRIPT_GLOW_ON', (d) => this.ws.glowStack(d.id, true)); on('SCRIPT_GLOW_OFF', (d) => this.ws.glowStack(d.id, false))
    on('VISUAL_REPORT', (d) => { try { this.ws.reportValue(d.id, d.value) } catch { /* block is gone */ } })
    on('EXTENSION_ADDED', (c) => this.extension(c)); on('BLOCKSINFO_UPDATE', (c) => this.extension(c))
    on('targetsUpdate', () => { clearTimeout(this.later); this.later = setTimeout(() => { const k = vm.editingTarget && [vm.editingTarget.id, vm.editingTarget.getCostumes().length, vm.editingTarget.getSounds().length].join(); if (k !== this.key) { this.key = k; this.refresh() } }, 60) })
    for (const c of vm.runtime._blockInfo) this.extension(c, true)
    this.watch()
  }
  extension(info, quiet) {
    const B = this.B
    const define = (list) => list.forEach((x) => { if (x.json) { const j = x.json; B.Blocks[j.type] = { init() { this.jsonInit(j) } } } })
    if (info.customFieldTypes) for (const f of Object.values(info.customFieldTypes)) { try { B.Field.register(f.scratchBlocksDefinition.json.type, f.implementation) } catch { /* standard field */ } }
    define(info.menus); define(info.blocks)
    if (!quiet) this.refresh()
  }
  load(xml) {
    const { B, ws } = this
    ws.removeChangeListener(this.vm.blockListener)
    const dom = B.Xml.textToDom(xml)
    try { B.Xml.clearWorkspaceAndLoadFromXml(dom, ws) } catch (e) { console.error(e) }
    ws.addChangeListener(this.vm.blockListener)
    ws.clearUndo()
    this.refresh(); this.home()
    this.list?.(!ws.getTopBlocks(false).length)
  }
  home() { // first script at the top left
    const { ws } = this, tops = ws.getTopBlocks(true)
    if (!tops.length || !ws.scrollbar) return
    const at = tops.map((x) => x.getRelativeToSurfaceXY()), s = ws.scale, m = ws.getMetrics()
    if (m) ws.scrollbar.set(Math.min(...at.map((p) => p.x)) * s - m.contentLeft - (this.small ? -150 : 34), Math.min(...at.map((p) => p.y)) * s - m.contentTop - 34)
  }
  refresh() {
    if (this.dead || !this.vm.editingTarget) return
    const { ws, B } = this, box = ws.toolbox_, id = box?.getSelectedCategoryId?.(), offset = id ? box.getCategoryScrollOffset?.() : 0
    try { ws.updateToolbox(toolbox(this.vm)); ws.toolboxRefreshEnabled_ = true; ws.refreshToolboxSelection_?.(); if (id) { const at = box.getCategoryPositionById(id); box.setFlyoutScrollPos(at + (offset || 0)) } } catch (e) { console.warn(e) }
    if (this.shown === false) this.list(false)
    void B
  }
  watch() { // the block that is running now shines
    let lit = null, quiet = 0
    const tick = () => {
      if (this.dead) return
      const t = this.vm.editingTarget, th = this.vm.runtime.threads.find((x) => x.target === t && !x.updateMonitor && x.status < 4), id = th?.peekStack?.()
      const path = id ? this.ws.getBlockById(id)?.svgGroup_ : null
      if (path) quiet = 0; else quiet++
      if (path ? path !== lit : quiet > 8) { lit?.classList.remove('sa-now'); path?.classList.add('sa-now'); lit = path }
      requestAnimationFrame(tick)
    }
    tick()
  }
  resize() { this.B.svgResize(this.ws); this.ws.toolbox_?.position?.() }
  undo(redo = false) { this.ws.undo(redo) }
  tidy() { this.ws.cleanUp(); setTimeout(() => this.home(), 50) }
  category(id) { try { this.ws.toolbox_.setSelectedCategoryById(id) } catch { /* not there */ } }
  dispose() { this.dead = true; this.unpull?.(); clearTimeout(this.later); this.off.forEach((f) => f()); this.B.hideChaff?.(); try { this.ws.dispose() } catch { /* already gone */ } this.host.textContent = '' }
}
export { has }
