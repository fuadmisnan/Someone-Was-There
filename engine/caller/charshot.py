"""Render character groups on green for thumbnails."""
import base64, subprocess, sys, time, json
from playwright.sync_api import sync_playwright
SHOTS = {
 'p1': ({'CARTER': {'x': -0.7, 'z': 0, 'ry': 0.3, 'worry': 0.8, 'phoneR': True}, 'ANNA': {'x': 0.9, 'z': -1.0, 'ry': -0.3, 'worry': 0.6}}, [0.1, 2.3, 5.4], [0.1, 1.7, -0.4], 40, False),
 'p2': ({'SULLIVAN': {'x': 0.9, 'z': -1.0, 'ry': -0.3, 'worry': 0.3}, 'CARTER': {'x': -0.7, 'z': 0, 'ry': 0.3, 'worry': 1}}, [0.1, 2.3, 5.4], [0.1, 1.7, -0.4], 40, False),
 'p3': ({'EMILY': {'x': 0.7, 'z': 0, 'ry': -0.25, 'worry': 0.1}, 'CARTER_P': {'x': -0.8, 'z': -0.9, 'ry': 0.3, 'worry': 1, 'phoneR': True}}, [0, 2.3, 5.4], [0, 1.7, -0.5], 40, False),
 'long': ({'CARTER': {'x': 0, 'z': 0, 'ry': 0.1, 'worry': 1, 'phoneR': True}, 'EMILY': {'x': 1.5, 'z': -1.0, 'ry': -0.3}, 'SULLIVAN': {'x': -1.5, 'z': -0.9, 'ry': 0.3, 'worry': 0.4}, 'FIGURE': {'x': 0.2, 'z': -2.4, 'ry': 0}}, [0, 2.0, 10.5], [0, 1.6, -0.6], 38, False),
}
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8796', '--bind', '127.0.0.1'], cwd='/home/claude/swt4', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        pg.on('pageerror', lambda e: print('PAGEERROR', e))
        pg.goto('http://127.0.0.1:8796/caller.html'); pg.wait_for_function('window.READY === true', timeout=60000)
        for name in sys.argv[1:]:
            s, cp, lp, fov, blood = SHOTS[name]
            pg.evaluate(f'window.setBlood({str(blood).lower()})')
            d = pg.evaluate('([s,c,l,f]) => window.renderChar(null, s, c, l, f)', [s, cp, lp, fov])
            open(f'/home/claude/swt4/char_{name}.png', 'wb').write(base64.b64decode(d.split(',')[1]))
        b.close()
finally: srv.terminate()
