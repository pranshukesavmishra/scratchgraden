// Written Scratch code -> a real Scratch 3 project. Runs in Node and in the browser.
import { parse, phrase } from '../../assets/app/blocks.js'

// shape -> [opcode, one entry per slot]. n number, s text, b yes/no, c color, i whole number, a angle; F:NAME menu kept in the block; M:INPUT:menuOpcode:FIELD menu input; V variable, L list, B broadcast
const T = {
  'move % steps': ['motion_movesteps', 'n:STEPS'], 'turn right % degrees': ['motion_turnright', 'n:DEGREES'], 'turn left % degrees': ['motion_turnleft', 'n:DEGREES'],
  'point in direction %': ['motion_pointindirection', 'a:DIRECTION'], 'point towards %': ['motion_pointtowards', 'M:TOWARDS:motion_pointtowards_menu:TOWARDS'],
  'go to x: % y: %': ['motion_gotoxy', 'n:X', 'n:Y'], 'go to %': ['motion_goto', 'M:TO:motion_goto_menu:TO'], 'glide % secs to x: % y: %': ['motion_glidesecstoxy', 'n:SECS', 'n:X', 'n:Y'], 'glide % secs to %': ['motion_glideto', 'n:SECS', 'M:TO:motion_glideto_menu:TO'],
  'change x by %': ['motion_changexby', 'n:DX'], 'change y by %': ['motion_changeyby', 'n:DY'], 'set x to %': ['motion_setx', 'n:X'], 'set y to %': ['motion_sety', 'n:Y'],
  'if on edge, bounce': ['motion_ifonedgebounce'], 'set rotation style %': ['motion_setrotationstyle', 'F:STYLE'], 'x position': ['motion_xposition'], 'y position': ['motion_yposition'], direction: ['motion_direction'],
  'say % for % seconds': ['looks_sayforsecs', 's:MESSAGE', 'n:SECS'], 'say %': ['looks_say', 's:MESSAGE'], 'think % for % seconds': ['looks_thinkforsecs', 's:MESSAGE', 'n:SECS'], 'think %': ['looks_think', 's:MESSAGE'],
  'switch costume to %': ['looks_switchcostumeto', 'M:COSTUME:looks_costume:COSTUME'], 'next costume': ['looks_nextcostume'], 'switch backdrop to %': ['looks_switchbackdropto', 'M:BACKDROP:looks_backdrops:BACKDROP'], 'switch backdrop to % and wait': ['looks_switchbackdroptoandwait', 'M:BACKDROP:looks_backdrops:BACKDROP'], 'next backdrop': ['looks_nextbackdrop'],
  'set size to % %': ['looks_setsizeto', 'n:SIZE'], 'set size to %': ['looks_setsizeto', 'n:SIZE'], 'change size by %': ['looks_changesizeby', 'n:CHANGE'], 'change % effect by %': ['looks_changeeffectby', 'F:EFFECT', 'n:CHANGE'], 'set % effect to %': ['looks_seteffectto', 'F:EFFECT', 'n:VALUE'], 'clear graphic effects': ['looks_cleargraphiceffects'], show: ['looks_show'], hide: ['looks_hide'],
  'go to % layer': ['looks_gotofrontback', 'F:FRONT_BACK'], 'go % % layers': ['looks_goforwardbackwardlayers', 'F:FORWARD_BACKWARD', 'i:NUM'], size: ['looks_size'], 'costume number': ['looks_costumenumbername', '=NUMBER_NAME:number'], 'costume name': ['looks_costumenumbername', '=NUMBER_NAME:name'], 'backdrop number': ['looks_backdropnumbername', '=NUMBER_NAME:number'], 'backdrop name': ['looks_backdropnumbername', '=NUMBER_NAME:name'],
  'start sound %': ['sound_play', 'M:SOUND_MENU:sound_sounds_menu:SOUND_MENU'], 'play sound % until done': ['sound_playuntildone', 'M:SOUND_MENU:sound_sounds_menu:SOUND_MENU'], 'stop all sounds': ['sound_stopallsounds'], 'change volume by %': ['sound_changevolumeby', 'n:VOLUME'], 'set volume to % %': ['sound_setvolumeto', 'n:VOLUME'], 'set volume to %': ['sound_setvolumeto', 'n:VOLUME'], volume: ['sound_volume'], 'clear sound effects': ['sound_cleareffects'],
  'when green flag clicked': ['event_whenflagclicked'], 'when % key pressed': ['event_whenkeypressed', 'F:KEY_OPTION'], 'when this sprite clicked': ['event_whenthisspriteclicked'], 'when stage clicked': ['event_whenstageclicked'], 'when backdrop switches to %': ['event_whenbackdropswitchesto', 'F:BACKDROP'], 'when I receive %': ['event_whenbroadcastreceived', 'BF'], 'when % > %': ['event_whengreaterthan', 'F:WHENGREATERTHANMENU', 'n:VALUE'], 'broadcast %': ['event_broadcast', 'B'], 'broadcast % and wait': ['event_broadcastandwait', 'B'],
  'wait % seconds': ['control_wait', 'n:DURATION'], 'repeat %': ['control_repeat', 'i:TIMES'], forever: ['control_forever'], 'if % then': ['control_if', 'b:CONDITION'], 'wait until %': ['control_wait_until', 'b:CONDITION'], 'repeat until %': ['control_repeat_until', 'b:CONDITION'], 'stop %': ['control_stop', 'F:STOP_OPTION'], 'when I start as a clone': ['control_start_as_clone'], 'create clone of %': ['control_create_clone_of', 'M:CLONE_OPTION:control_create_clone_of_menu:CLONE_OPTION'], 'delete this clone': ['control_delete_this_clone'],
  'touching % ?': ['sensing_touchingobject', 'M:TOUCHINGOBJECTMENU:sensing_touchingobjectmenu:TOUCHINGOBJECTMENU'], 'touching color % ?': ['sensing_touchingcolor', 'c:COLOR'], 'color % is touching % ?': ['sensing_coloristouchingcolor', 'c:COLOR', 'c:COLOR2'], 'distance to %': ['sensing_distanceto', 'M:DISTANCETOMENU:sensing_distancetomenu:DISTANCETOMENU'], 'ask % and wait': ['sensing_askandwait', 's:QUESTION'], answer: ['sensing_answer'], 'key % pressed?': ['sensing_keypressed', 'M:KEY_OPTION:sensing_keyoptions:KEY_OPTION'], 'mouse down?': ['sensing_mousedown'], 'mouse x': ['sensing_mousex'], 'mouse y': ['sensing_mousey'], 'set drag mode %': ['sensing_setdragmode', 'F:DRAG_MODE'], loudness: ['sensing_loudness'], timer: ['sensing_timer'], 'reset timer': ['sensing_resettimer'], 'current %': ['sensing_current', 'F:CURRENTMENU'], 'days since 2000': ['sensing_dayssince2000'], username: ['sensing_username'],
  '% + %': ['operator_add', 'n:NUM1', 'n:NUM2'], '% - %': ['operator_subtract', 'n:NUM1', 'n:NUM2'], '% * %': ['operator_multiply', 'n:NUM1', 'n:NUM2'], '% / %': ['operator_divide', 'n:NUM1', 'n:NUM2'], 'pick random % to %': ['operator_random', 'n:FROM', 'n:TO'], '% > %': ['operator_gt', 's:OPERAND1', 's:OPERAND2'], '% < %': ['operator_lt', 's:OPERAND1', 's:OPERAND2'], '% = %': ['operator_equals', 's:OPERAND1', 's:OPERAND2'], '% and %': ['operator_and', 'b:OPERAND1', 'b:OPERAND2'], '% or %': ['operator_or', 'b:OPERAND1', 'b:OPERAND2'], 'not %': ['operator_not', 'b:OPERAND'],
  'join % %': ['operator_join', 's:STRING1', 's:STRING2'], 'letter % of %': ['operator_letter_of', 'i:LETTER', 's:STRING'], '% mod %': ['operator_mod', 'n:NUM1', 'n:NUM2'], 'round %': ['operator_round', 'n:NUM'],
  'set % to %': ['data_setvariableto', 'V', 's:VALUE'], 'change % by %': ['data_changevariableby', 'V', 'n:VALUE'], 'show variable %': ['data_showvariable', 'V'], 'hide variable %': ['data_hidevariable', 'V'],
  'add % to %': ['data_addtolist', 's:ITEM', 'L'], 'delete % of %': ['data_deleteoflist', 'i:INDEX', 'L'], 'delete all of %': ['data_deletealloflist', 'L'], 'insert % at % of %': ['data_insertatlist', 's:ITEM', 'i:INDEX', 'L'], 'replace item % of % with %': ['data_replaceitemoflist', 'i:INDEX', 'L', 's:ITEM'], 'item % of %': ['data_itemoflist', 'i:INDEX', 'L'], 'item # of % in %': ['data_itemnumoflist', 's:ITEM', 'L'], 'show list %': ['data_showlist', 'L'], 'hide list %': ['data_hidelist', 'L'],
  'erase all': ['pen_clear'], stamp: ['pen_stamp'], 'pen down': ['pen_penDown'], 'pen up': ['pen_penUp'], 'set pen color to %': ['pen_setPenColorToColor', 'c:COLOR'], 'change pen % by %': ['pen_changePenColorParamBy', 'M:COLOR_PARAM:pen_menu_colorParam:colorParam', 'n:VALUE'], 'set pen % to %': ['pen_setPenColorParamTo', 'M:COLOR_PARAM:pen_menu_colorParam:colorParam', 'n:VALUE'], 'change pen size by %': ['pen_changePenSizeBy', 'n:SIZE'], 'set pen size to %': ['pen_setPenSizeTo', 'n:SIZE'],
  'play drum % for % beats': ['music_playDrumForBeats', 'M:DRUM:music_menu_DRUM:DRUM', 'n:BEATS'], 'rest for % beats': ['music_restForBeats', 'n:BEATS'], 'play note % for % beats': ['music_playNoteForBeats', 'N:NOTE', 'n:BEATS'], 'set instrument to %': ['music_setInstrument', 'M:INSTRUMENT:music_menu_INSTRUMENT:INSTRUMENT'], 'set tempo to %': ['music_setTempo', 'n:TEMPO'], 'change tempo by %': ['music_changeTempo', 'n:TEMPO'], tempo: ['music_getTempo'],
}
const MATH = ['abs', 'floor', 'ceiling', 'sqrt', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'ln', 'log', 'e ^', '10 ^']
const EFFECT = ['color', 'fisheye', 'whirl', 'pixelate', 'mosaic', 'brightness', 'ghost']
const SHADOW = { n: ['4', ''], i: ['7', ''], a: ['8', ''], s: ['10', ''], c: ['9', '#000000'] }
const BOOL = /^(operator_(gt|lt|equals|and|or|not|contains)|sensing_(touching|coloris|key|mousedown)|data_listcontains)/
const SPECIAL = { 'mouse-pointer': '_mouse_', 'random position': '_random_', edge: '_edge_', myself: '_myself_' }
const KEYS = ['space', 'up arrow', 'down arrow', 'right arrow', 'left arrow', 'any', ...'abcdefghijklmnopqrstuvwxyz0123456789']
export function md5(text) { // plain MD5, the name Scratch gives to pictures
  const b = new TextEncoder().encode(text), n = ((b.length + 8) >> 6) + 1, w = new Int32Array(n * 16), rl = (x, c) => (x << c) | (x >>> (32 - c)); b.forEach((v, i) => { w[i >> 2] |= v << ((i % 4) * 8) }); w[b.length >> 2] |= 0x80 << ((b.length % 4) * 8); w[n * 16 - 2] = b.length * 8
  const S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21]; let a0 = 0x67452301, b0 = 0xefcdab89 | 0, c0 = 0x98badcfe | 0, d0 = 0x10325476
  for (let i = 0; i < w.length; i += 16) {
    let [A, B, C, D] = [a0, b0, c0, d0]
    for (let j = 0; j < 64; j++) { const r = j >> 4, F = r === 0 ? (B & C) | (~B & D) : r === 1 ? (D & B) | (~D & C) : r === 2 ? B ^ C ^ D : C ^ (B | ~D), g = r === 0 ? j : r === 1 ? (5 * j + 1) % 16 : r === 2 ? (3 * j + 5) % 16 : (7 * j) % 16, K = (Math.abs(Math.sin(j + 1)) * 4294967296) | 0; const t = D; D = C; C = B; B = (B + rl((A + F + K + w[i + g]) | 0, S[r * 4 + (j % 4)])) | 0; A = t }
    a0 = (a0 + A) | 0; b0 = (b0 + B) | 0; c0 = (c0 + C) | 0; d0 = (d0 + D) | 0
  }
  return [a0, b0, c0, d0].map((v) => [0, 8, 16, 24].map((k) => ((v >>> k) & 255).toString(16).padStart(2, '0')).join('')).join('')
}
const clean = (s) => s.replace(/\s+\?/g, ' ?').replace(/%\?/g, '% ?').replace(/^turn ↻/, 'turn right').replace(/^if on edge bounce$/, 'if on edge, bounce').replace(/^% % /, (m) => m)

export function compile(spec, base, { code = true } = {}) { // base: { sprites, backdrops, sounds } from assets/library/index.json
  const errors = [], warn = (m) => errors.push(m), files = {}
  // pictures drawn for this build only: art: { Name: { costumes: { a: Pic } } }, scenes: { Name: Pic }
  const drawn = (name, p) => { const svg = p.svg(), id = md5(svg); files[id + '.svg'] = svg; return { name, assetId: id, md5ext: id + '.svg', dataFormat: 'svg', bitmapResolution: 1, rotationCenterX: p.cx, rotationCenterY: p.cy } }
  const lib = spec.art || spec.scenes ? { sounds: base.sounds, sprites: [...Object.entries(spec.art ?? {}).map(([name, a]) => ({ name, tags: [], costumes: Object.entries(a.costumes).map(([n, p]) => drawn(n, p)), sounds: [] })), ...base.sprites], backdrops: [...Object.entries(spec.scenes ?? {}).map(([n, p]) => drawn(n, p)), ...base.backdrops] } : base
  const find = (list, name, what) => { const x = list.find((a) => a.name.toLowerCase() === String(name).toLowerCase()); if (!x) warn(`${what} "${name}" is not in the library`); return x }
  const pic = (c, name) => ({ name: name ?? c.name, assetId: c.assetId, md5ext: c.md5ext, dataFormat: c.dataFormat, bitmapResolution: c.bitmapResolution ?? 1, rotationCenterX: c.rotationCenterX, rotationCenterY: c.rotationCenterY })
  const snd = (name) => { let f = find(lib.sounds, name, 'Sound'); return f && { name: f.name, assetId: f.assetId, md5ext: f.md5ext, dataFormat: f.md5ext.split('.').pop(), format: f.format ?? '', rate: f.rate, sampleCount: f.sampleCount } }
  const global = { vars: { ...(spec.vars ?? {}) }, lists: { ...(spec.lists ?? {}) } }, calls = {}, ext = new Set()
  const gid = (k, n) => `${k}-${n}`
  const names = spec.sprites.map((s) => s.name)
  const stage = { isStage: true, name: 'Stage', variables: {}, lists: {}, broadcasts: {}, blocks: {}, comments: {}, currentCostume: 0, costumes: (spec.backdrops ?? ['Blue Sky']).map((b) => find(lib.backdrops, b, 'Backdrop')).filter(Boolean).map((b) => pic(b)), sounds: (spec.stage?.sounds ?? []).map(snd).filter(Boolean), volume: 100, layerOrder: 0, tempo: 60, videoTransparency: 50, videoState: 'on', textToSpeechLanguage: null }
  for (const [n, v] of Object.entries(global.vars)) stage.variables[gid('v', n)] = [n, v]
  for (const [n, v] of Object.entries(global.lists)) stage.lists[gid('l', n)] = [n, v]
  const targets = [stage]
  const src = [[stage, spec.stage ?? {}, null]]
  spec.sprites.forEach((s, i) => {
    const from = find(lib.sprites, s.from ?? s.name, 'Sprite'); if (!from) return
    let cos = from.costumes.map((c) => pic(c))
    if (s.costumes) cos = s.costumes.map((n) => { const [a, b] = n.split('='), k = cos.find((c) => c.name.toLowerCase() === a.toLowerCase()); if (!k) warn(`${s.name}: no costume "${a}" (it has ${cos.map((c) => c.name).join(', ')})`); return k && { ...k, name: b ?? k.name } }).filter(Boolean)
    const own = [...new Set([...(from.sounds ?? []).map((x) => x.name), ...(s.sounds ?? [])])]
    const t = { isStage: false, name: s.name, variables: {}, lists: {}, broadcasts: {}, blocks: {}, comments: {}, currentCostume: Math.max(0, cos.findIndex((c) => c.name === s.costume)), costumes: cos, sounds: [], volume: 100, visible: s.visible ?? true, x: s.x ?? 0, y: s.y ?? 0, size: s.size ?? 100, direction: s.dir ?? 90, draggable: Boolean(s.drag), layerOrder: i + 1, rotationStyle: s.rot ?? 'all around' }
    t.sounds = own.map((n) => { const f = (from.sounds ?? []).find((x) => x.name === n); return f ? { name: f.name, assetId: f.assetId, md5ext: f.md5ext, dataFormat: f.dataFormat || f.md5ext.split('.').pop(), format: f.format ?? '', rate: f.rate, sampleCount: f.sampleCount } : snd(n) }).filter(Boolean)
    for (const [n, v] of Object.entries(s.vars ?? {})) t.variables[gid('v' + i, n)] = [n, v]
    for (const [n, v] of Object.entries(s.lists ?? {})) t.lists[gid('l' + i, n)] = [n, v]
    targets.push(t); src.push([t, s, i])
  })
  let uid = 0
  for (const [t, s] of src) {
    const text = (code ? [s.give, s.code] : [s.start ?? s.give]).filter(Boolean).join('\n\n'); if (!text) continue
    const where = t.name, B = t.blocks, id = () => 'b' + (uid++).toString(36)
    const scripts = parse(text.split('\n').filter((l) => !/^\s*\/\//.test(l)).join('\n')), procs = {}
    const look = (kind, n) => { const K = kind === 'v' ? 'variables' : 'lists'; for (const x of [t, stage]) for (const [k, v] of Object.entries(x[K])) if (v[0] === n) return [n, k]; return null }
    for (const sc of scripts) if (/^define/i.test(sc[0].text)) {
      const fast = /::\s*fast$/.test(sc[0].text), p = phrase(sc[0].text.replace(/::\s*fast$/, '').replace(/^define\s+/i, '')), key = clean(p.shape)
      procs[key] = { args: p.slots.map((q) => ({ name: q.shape, id: id(), bool: q.kind === 'bool' })), fast }; let k = 0; procs[key].code = key.replace(/%/g, () => (procs[key].args[k++].bool ? '%b' : '%s'))
    }
    const at = (n) => `${where}: "${n.text ?? n.shape}"`
    const mk = (opcode, parent) => { const k = id(); B[k] = { opcode, next: null, parent, inputs: {}, fields: {}, shadow: false, topLevel: false }; if (/^(pen|music)_/.test(opcode)) ext.add(opcode.split('_')[0]); return k }
    const lit = (type, v) => [Number(SHADOW[type][0]), String(v)]
    const input = (type, slot, parent, args) => { // -> input array, or null for an empty yes/no
      if (type === 'b') { if (slot.kind !== 'bool') { warn(`${where}: "${slot.text ?? slot.shape}" must be a <yes/no> block`); return null } return [2, reporter(slot, parent, args)] }
      if (slot.kind === 'num' || slot.kind === 'text') {
        if (type === 'c' && !/^#[0-9a-f]{6}$/i.test(slot.text)) warn(`${where}: color needs [#rrggbb], got "${slot.text}"`)
        if ('nia'.includes(type) && slot.text !== '' && isNaN(Number(slot.text)) && !(type === 'i' && /^(all|last|random)$/.test(slot.text))) warn(`${where}: number expected, got "${slot.text}"`)
        return [1, lit(type, slot.text)]
      }
      const r = reporter(slot, parent, args); return [3, r, lit(type, SHADOW[type][1])]
    }
    const reporter = (slot, parent, args) => {
      const shape = clean(slot.shape), n = slot.slots.length
      if (slot.kind === 'round' && !n) {
        const a = args?.find((x) => x.name === slot.shape); if (a) { const k = mk('argument_reporter_string_number', parent); B[k].fields.VALUE = [a.name, null]; return k }
        const v = look('v', slot.shape); if (v) return [12, ...v]
        const l = look('l', slot.shape); if (l && !T[shape]) return [13, ...l]
      }
      if (slot.kind === 'bool' && !n) { const a = args?.find((x) => x.name === slot.shape); if (a) { const k = mk('argument_reporter_boolean', parent); B[k].fields.VALUE = [a.name, null]; return k } }
      const k = make(slot, shape, parent, args)
      if (k && (slot.kind === 'bool') !== BOOL.test(B[k].opcode)) warn(`${where}: "${slot.shape}" is in the wrong brackets`)
      return k
    }
    const menuCheck = (menu, v) => {
      const m = SPECIAL[v]; if (m) return m
      if (/^(motion_|sensing_touchingobjectmenu|sensing_distance|control_create)/.test(menu) && !names.includes(v)) warn(`${where}: no sprite "${v}"`)
      if (menu === 'looks_costume' && !t.costumes.some((c) => c.name === v)) warn(`${where}: no costume "${v}" (it has ${t.costumes.map((c) => c.name).join(', ')})`)
      if (menu === 'looks_backdrops' && !/^(next|previous|random) backdrop$/.test(v) && !stage.costumes.some((c) => c.name === v)) warn(`${where}: no backdrop "${v}"`)
      if (menu === 'sound_sounds_menu' && !t.sounds.some((c) => c.name === v)) warn(`${where}: no sound "${v}" (it has ${t.sounds.map((c) => c.name).join(', ') || 'none'}; add it to sounds)`)
      if (menu === 'sensing_keyoptions' && !KEYS.includes(v)) warn(`${where}: no key "${v}"`)
      return v
    }
    const make = (n, shape, parent, args) => {
      const S = n.slots, first = S[0]?.text
      let def = T[shape]
      if (/^% of %$/.test(shape)) {
        if (MATH.includes(first)) { const k = mk('operator_mathop', parent); B[k].fields.OPERATOR = [first, null]; B[k].inputs.NUM = input('n', S[1], k, args); return k }
        const k = mk('sensing_of', parent); B[k].fields.PROPERTY = [first, null]; const m = mk('sensing_of_object_menu', k), v = S[1].text; if (v !== 'Stage' && !names.includes(v)) warn(`${at(n)}: no sprite "${v}"`); B[m].fields.OBJECT = [v === 'Stage' ? '_stage_' : v, null]; B[m].shadow = true; B[k].inputs.OBJECT = [1, m]; return k
      }
      if (shape === 'length of %') { const l = S[0].kind === 'text' && look('l', S[0].text), k = mk(l ? 'data_lengthoflist' : 'operator_length', parent); if (l) B[k].fields.LIST = l; else B[k].inputs.STRING = input('s', S[0], k, args); return k }
      if (shape === '% contains % ?') { const l = S[0].kind === 'text' && look('l', S[0].text), k = mk(l ? 'data_listcontainsitem' : 'operator_contains', parent); if (l) { B[k].fields.LIST = l; B[k].inputs.ITEM = input('s', S[1], k, args) } else { B[k].inputs.STRING1 = input('s', S[0], k, args); B[k].inputs.STRING2 = input('s', S[1], k, args) } return k }
      if (/^(set|change) % effect/.test(shape) && /^(pitch|pan left\/right)$/i.test(first)) { const k = mk(/^set/.test(shape) ? 'sound_seteffectto' : 'sound_changeeffectby', parent); B[k].fields.EFFECT = [first.toUpperCase().replace('PAN LEFT/RIGHT', 'PAN'), null]; B[k].inputs.VALUE = input('n', S[1], k, args); return k }
      if (/^if % then$/.test(shape) && n.other) def = ['control_if_else', 'b:CONDITION']
      if (/^touching color/.test(shape)) def = T['touching color % ?']
      if (!def && procs[shape]) {
        const p = procs[shape], k = mk('procedures_call', parent); B[k].mutation = { tagName: 'mutation', children: [], proccode: p.code, argumentids: JSON.stringify(p.args.map((a) => a.id)), warp: String(p.fast) }
        p.args.forEach((a, i) => { const v = input(a.bool ? 'b' : 's', S[i], k, args); if (v) B[k].inputs[a.id] = v; if (v && v[0] !== 1 && typeof v[1] === 'string') B[v[1]].parent = k }); return k
      }
      if (!def) { warn(`${where}: I do not know the block "${n.text ?? n.shape}"${/^\S+$/.test(n.shape) ? ' (is the variable listed?)' : ''}`); return null }
      const k = mk(def[0], parent), b = B[k]
      def.slice(1).forEach((d, i) => {
        const [kind, name, menu, field] = d.split(':')
        if (d[0] === '=') { b.fields[d.slice(1).split(':')[0]] = [menu ?? d.split(':')[1], null]; return }
        const q = S[i]; if (!q) return warn(`${at(n)}: something is missing`)
        if (kind === 'F') {
          let v = q.text; if (v === undefined) return warn(`${at(n)}: choose from the menu in [square brackets]`)
          if (name === 'EFFECT') { if (!EFFECT.includes(v.toLowerCase())) warn(`${at(n)}: no effect "${v}"`); v = v.toUpperCase() }
          if (name === 'KEY_OPTION' && !KEYS.includes(v)) warn(`${at(n)}: no key "${v}"`)
          if (name === 'BACKDROP' && !stage.costumes.some((c) => c.name === v)) warn(`${at(n)}: no backdrop "${v}"`)
          if (name === 'STYLE' && !["left-right", "don't rotate", 'all around'].includes(v)) warn(`${at(n)}: no style "${v}"`)
          if (/WHENGREATER|CURRENTMENU/.test(name)) v = v.toUpperCase().replace('DAY OF WEEK', 'DAYOFWEEK')
          b.fields[name] = [v, null]
          if (name === 'STOP_OPTION') { if (!['all', 'this script', 'other scripts in sprite'].includes(v)) warn(`${at(n)}: stop what?`); b.mutation = { tagName: 'mutation', children: [], hasnext: String(v === 'other scripts in sprite') } }
        } else if (kind === 'M') {
          if (q.kind === 'text' || q.kind === 'num') { const m = mk(menu, k); B[m].shadow = true; B[m].fields[field] = [menuCheck(menu, q.text), null]; b.inputs[name] = [1, m] } else {
            const m = mk(menu, k); B[m].shadow = true; B[m].fields[field] = [{ looks_costume: t.costumes[0].name, looks_backdrops: stage.costumes[0]?.name, sensing_keyoptions: 'space', music_menu_DRUM: '1', music_menu_INSTRUMENT: '1' }[menu] ?? '_mouse_', null]; b.inputs[name] = [3, reporter(q, k, args), m]
          }
        } else if (kind === 'N') { const m = mk('note', k); B[m].shadow = true; B[m].fields.NOTE = [q.text ?? '60', null]; b.inputs[name] = q.text !== undefined ? [1, m] : [3, reporter(q, k, args), m] }
        else if (kind === 'V' || kind === 'L') { const v = look(kind.toLowerCase(), q.text ?? q.shape); if (!v) return warn(`${at(n)}: ${kind === 'V' ? 'variable' : 'list'} "${q.text ?? q.shape}" is not listed`); b.fields[kind === 'V' ? 'VARIABLE' : 'LIST'] = v }
        else if (kind === 'B' || kind === 'BF') { const v = q.text; if (v === undefined) return warn(`${at(n)}: message in [square brackets]`); stage.broadcasts['m-' + v] = v; if (kind === 'B') { b.inputs.BROADCAST_INPUT = [1, [11, v, 'm-' + v]]; calls[v] = (calls[v] ?? 0) | 1 } else { b.fields.BROADCAST_OPTION = [v, 'm-' + v]; calls[v] = (calls[v] ?? 0) | 2 } }
        else { const v = input(kind, q, k, args); if (v) b.inputs[name] = v }
      })
      return k
    }
    const chain = (list, parent, args) => {
      let head = null, prev = null
      for (const n of list) {
        const k = make(n, clean(n.shape), prev ?? parent, args); if (!k) continue
        if (n.body) { const c = chain(n.body, k, args); if (c) B[k].inputs.SUBSTACK = [2, c]; if (n.other) { const e = chain(n.other, k, args); if (e) B[k].inputs.SUBSTACK2 = [2, e] } }
        if (prev) B[prev].next = k; else head = k
        prev = k
      }
      return head
    }
    let y = 40
    for (const sc of scripts) {
      let k
      if (/^define/i.test(sc[0].text)) {
        const key = clean(phrase(sc[0].text.replace(/::\s*fast$/, '').replace(/^define\s+/i, '')).shape), p = procs[key]
        k = mk('procedures_definition', null); const q = mk('procedures_prototype', k); B[q].shadow = true
        B[q].mutation = { tagName: 'mutation', children: [], proccode: p.code, argumentids: JSON.stringify(p.args.map((a) => a.id)), argumentnames: JSON.stringify(p.args.map((a) => a.name)), argumentdefaults: JSON.stringify(p.args.map((a) => (a.bool ? 'false' : ''))), warp: String(p.fast) }
        for (const a of p.args) { const r = mk(a.bool ? 'argument_reporter_boolean' : 'argument_reporter_string_number', q); B[r].shadow = true; B[r].fields.VALUE = [a.name, null]; B[q].inputs[a.id] = [1, r] }
        B[k].inputs.custom_block = [1, q]; const c = chain(sc.slice(1), k, p.args); B[k].next = c
      } else { if (!sc[0].hat) warn(`${where}: a script starts with "${sc[0].text}"; it needs a hat block`); k = chain(sc, null) }
      if (!k) continue
      B[k].topLevel = true; B[k].x = 60; B[k].y = y; y += 90 + sc.length * 60 + JSON.stringify(sc).split('"cat"').length * 34
    }
  }
  if (code) for (const [m, v] of Object.entries(calls)) if (v !== 3) warn(v === 1 ? `Nobody receives [${m}]` : `Nobody broadcasts [${m}]`)
  const monitors = []; let my = 5
  for (const one of spec.show ?? []) { // 'score' or { name: 'score', x, y, mode: 'large' }
    const o = typeof one === 'string' ? {} : one, n = o.name ?? one, l = n in global.lists, k = gid(l ? 'l' : 'v', n); if (!l && !(n in global.vars)) { warn(`show: "${n}" is not a variable or list for all sprites`); continue }
    monitors.push(l ? { id: k, mode: 'list', opcode: 'data_listcontents', params: { LIST: n }, spriteName: null, value: global.lists[n], width: o.w ?? 110, height: o.h ?? 180, x: o.x ?? 365, y: o.y ?? 5, visible: true } : { id: k, mode: o.mode ?? 'default', opcode: 'data_variable', params: { VARIABLE: n }, spriteName: null, value: global.vars[n], width: 0, height: 0, x: o.x ?? 5, y: o.y ?? my, visible: true, sliderMin: 0, sliderMax: 100, isDiscrete: true }); if (!l && o.y === undefined) my += 28
  }
  return { errors, files, project: { targets, monitors, extensions: [...ext], meta: { semver: '3.0.0', vm: '4.8.0', agent: 'Scratch Academy by GradeNext' } } }
}
