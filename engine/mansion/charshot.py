"""Render character groups on green for thumbnails."""
import base64, subprocess, sys, time, json
from playwright.sync_api import sync_playwright
SHOTS = {
 'p1': ({'CARTER': {'x': 0, 'z': 0, 'ry': 0.25, 'worry': 0.7, 'hy': -0.15}, 'RICHARD': {'x': 1.6, 'z': -1.2, 'ry': -0.3, 'worry': 1}}, [0.5, 2.3, 4.6], [0.6, 1.7, 0], 40),
 'p2': ({'MARGARET': {'x': 0, 'z': 0, 'ry': 0.2, 'worry': 1, 'talk': True, 't': 0.05}, 'EMILY': {'x': -1.5, 'z': -1.2, 'ry': 0.4, 'worry': 0.8}}, [-0.4, 2.2, 4.4], [-0.5, 1.7, 0], 40),
 'p3': ({'FIFTH': {'x': 0.9, 'z': -1.0, 'ry': -0.2}, 'EMILY': {'x': -0.7, 'z': 0.2, 'ry': 0.3, 'worry': 1, 'talk': True, 't': 0.05}}, [0, 2.3, 4.8], [0.1, 1.7, 0], 40),
 'long': ({'CARTER': {'x': 0, 'z': 0, 'ry': 0.3, 'worry': 0.6}, 'MARGARET': {'x': -1.3, 'z': -0.8, 'ry': 0.3, 'worry': 1}, 'FIFTH': {'x': 1.3, 'z': -1.6, 'ry': -0.2}}, [0, 2.0, 10.5], [0, 1.6, -0.5], 38),
}
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8799', '--bind', '127.0.0.1'], cwd='/home/claude/swt2', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        pg.on('pageerror', lambda e: print('PAGEERROR', e))
        pg.goto('http://127.0.0.1:8799/mansion.html'); pg.wait_for_function('window.READY === true', timeout=60000)
        for name in sys.argv[1:]:
            s, cp, lp, fov = SHOTS[name]
            d = pg.evaluate('([s,c,l,f]) => window.renderChar(null, s, c, l, f)', [s, cp, lp, fov])
            open(f'/home/claude/swt2/char_{name}.png', 'wb').write(base64.b64decode(d.split(',')[1]))
        b.close()
finally: srv.terminate()
