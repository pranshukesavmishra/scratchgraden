"""python3 check.py L1S3 [L1S4 ...]   plays both builds of each session and prints what is wrong. Pictures go to /tmp/course/."""
import sys, os, json, re, base64, http.server, threading, functools
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.dirname(__file__) + '/../..'); os.makedirs('/tmp/course', exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.mjs': 'text/javascript', '.js': 'text/javascript'}
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=R)); threading.Thread(target=srv.serve_forever, daemon=True).start()
known = json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/blocks.json'))
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); g = b.new_page(); g.on('pageerror', lambda e: 'Audio Context' in str(e) or print('page error:', str(e)[:300]))
    g.goto(f'http://127.0.0.1:{srv.server_port}/tools/course/check.html'); g.wait_for_function('window.ready', timeout=60000)
    ids = [f[:-4] for f in sorted(os.listdir(os.path.dirname(os.path.abspath(__file__)) + "/sessions"))] if "--all" in sys.argv else sys.argv[1:]
    for i in ids:
        try: r = g.evaluate('([i,k]) => check(i,k)', [i, known])
        except Exception as e: print(f'{i}: FAIL {str(e).splitlines()[0][:400]}'); bad += 1; continue
        for k, v in r['builds'].items():
            for n in ('shot', 'first'):
                if v.get(n): open(f'/tmp/course/{i}-{k}-{n}.webp', 'wb').write(base64.b64decode(v[n].split(',')[1]))
            json.dump({'start': v['start'], 'done': v['done']}, open(f'/tmp/course/{i}-{k}.json', 'w'))
        if r['out']: bad += 1; print(f'{i}: {len(r["out"])} to fix'); [print('   -', x) for x in r['out']]
        else: print(f'{i}: OK', {k: v['blocks'] for k, v in r['builds'].items()})
    b.close()
sys.exit(1 if bad else 0)
