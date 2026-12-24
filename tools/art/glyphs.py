"""Letter shapes from the site's own font (Baloo 2, Open Font License), so words in pictures look the same on every device."""
import json, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
f = instantiateVariableFont(TTFont('../../assets/app/fonts/baloo-2-latin-wght-normal.woff2'), {'wght': 800})
gs, cmap, upm = f.getGlyphSet(), f.getBestCmap(), f['head'].unitsPerEm
out = {}
for ch in [chr(c) for c in range(33, 127)] + ['×', '÷', '•']:
    if ord(ch) not in cmap: continue
    g = gs[cmap[ord(ch)]]; p = SVGPathPen(gs, ntos=lambda v: ('%.1f' % v).rstrip('0').rstrip('.')); g.draw(TransformPen(p, (100 / upm, 0, 0, -100 / upm, 0, 0)))
    out[ch] = [round(g.width * 100 / upm, 1), p.getCommands()]
open('glyphs.mjs', 'w').write('// Made by glyphs.py from Baloo 2 (Open Font License).\nexport default ' + json.dumps(out, separators=(',', ':'), ensure_ascii=False) + '\n')
print(len(out), 'letters', len(json.dumps(out)), 'bytes', 'cap', out['H'][0])
