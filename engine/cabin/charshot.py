"""Render character groups on green for thumbnails."""
import base64, subprocess, sys, time, json
from playwright.sync_api import sync_playwright
SHOTS = {
 'p1': ({'ETHAN': {'x': -0.7, 'z': 0, 'ry': 0.3, 'worry': 1}, 'VICTOR': {'x': 0.9, 'z': -1.0, 'ry': -0.3, 'smile': True}}, [0.1, 2.3, 5.2], [0.1, 1.7, -0.4], 40, False),
 'p2': ({'OLIVIA': {'x': 0.8, 'z': 0, 'ry': -0.25, 'worry': 1, 'talk': True, 't': 0.05}, 'SARAH': {'x': -0.9, 'z': -1.0, 'ry': 0.3, 'worry': 0.2}}, [0, 2.3, 5.2], [0, 1.7, -0.4], 40, False),
 'p3': ({'ETHAN': {'x': 0.2, 'z': 0, 'ry': 0.15, 'worry': 1, 'armR': 1.5}, 'FIGURE': {'x': -0.9, 'z': -1.4, 'ry': 0.2}}, [0, 2.3, 5.4], [0, 1.7, -0.5], 40, True),
 'long': ({'ETHAN': {'x': 0, 'z': 0, 'ry': 0.1, 'worry': 1, 'armR': 1.4}, 'VICTOR': {'x': 1.4, 'z': -1.0, 'ry': -0.3, 'smile': True}, 'SARAH': {'x': -1.4, 'z': -0.9, 'ry': 0.3}, 'FIGURE': {'x': 0.2, 'z': -2.4, 'ry': 0}}, [0, 2.0, 10.5], [0, 1.6, -0.6], 38, True),
}
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8798', '--bind', '127.0.0.1'], cwd='/home/claude/swt3', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        pg.on('pageerror', lambda e: print('PAGEERROR', e))
        pg.goto('http://127.0.0.1:8798/cabin.html'); pg.wait_for_function('window.READY === true', timeout=60000)
        for name in sys.argv[1:]:
            s, cp, lp, fov, blood = SHOTS[name]
            pg.evaluate(f'window.setBlood({str(blood).lower()})')
            d = pg.evaluate('([s,c,l,f]) => window.renderChar(null, s, c, l, f)', [s, cp, lp, fov])
            open(f'/home/claude/swt3/char_{name}.png', 'wb').write(base64.b64decode(d.split(',')[1]))
        b.close()
finally: srv.terminate()
