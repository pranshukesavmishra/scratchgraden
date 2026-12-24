"""python3 boss.py L1S24 [L1S25 ...] [--play | --goals] [--one]
Plays Boss builds and prints what is wrong. Pictures: /tmp/boss/<ID>.png (cover, more moments, stopped game, start project).
--play only plays the story, --goals only the goals, --one uses one random seed (faster while you work)."""
import sys, os, json, base64, http.server, threading, functools, subprocess
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(here + '/../..'); O = '/tmp/boss'; os.makedirs(O, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.mjs': 'text/javascript', '.js': 'text/javascript'}
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=R)); threading.Thread(target=srv.serve_forever, daemon=True).start()
ids = [a for a in sys.argv[1:] if not a.startswith('--')] or [f[:-4] for f in sorted(os.listdir(here + '/boss')) if f.startswith('L')]
opt = {'only': 'play' if '--play' in sys.argv else 'goals' if '--goals' in sys.argv else None}
if '--one' in sys.argv: opt['seeds'] = [7]
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for i in ids:
        g = b.new_page(); g.set_default_timeout(600000); g.on('pageerror', lambda e: 'Audio Context' in str(e) or print('page error:', str(e)[:300]))
        g.goto(f'http://127.0.0.1:{srv.server_port}/tools/course/boss.html'); g.wait_for_function('window.ready', timeout=90000)
        try: r = g.evaluate('([i,f,o]) => boss(i,f,o)', [i, f'./boss/{i}.mjs', opt])
        except Exception as e: print(f'{i}: FAIL {str(e).splitlines()[0][:500]}'); bad += 1; g.close(); continue
        names = []
        for k, u in enumerate([*r.get('shots', []), r.get('first')]):
            if u: f = f'{O}/{i}-{k}.webp'; open(f, 'wb').write(base64.b64decode(u.split(',')[1])); names.append(f)
        if names: subprocess.run(['montage', *names, '-tile', '4x', '-geometry', '360x270+3+3', f'{O}/{i}.png'])
        if r.get('done') and opt['only'] is None: json.dump({k: r[k] for k in ('start', 'done', 'files')}, open(f'{O}/{i}.json', 'w')); r.get('shots') and open(f'{O}/{i}-cover.webp', 'wb').write(base64.b64decode(r['shots'][0].split(',')[1]))
        if r['out']: bad += 1; print(f'{i}: {len(r["out"])} to fix ({r.get("size")} blocks)'); [print('   -', x[:1500]) for x in r['out']]
        else: print(f'{i}: OK {r["size"]} blocks, {r["given"]} of them given')
        g.close()
    b.close()
sys.exit(1 if bad else 0)
