"""Usage: render.py EP stills t1 t2 ... | render.py EP video OUT [t0 t1]  | render.py EP thumb T 'TITLE|LINE2' COLOR 'PART 1' OUT"""
import sys, base64, subprocess, json, time
from playwright.sync_api import sync_playwright
EP = sys.argv[1]; mode = sys.argv[2]; LAND = EP == 'L'
tl = json.load(open(f'/home/claude/swt2/tl_ep{EP}.json'))
port = 8789 if LAND else 8790 + int(EP)
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd='/home/claude/swt2', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(viewport={'width': 1920, 'height': 1080} if LAND else {'width': 1080, 'height': 1920})
        pg.on('console', lambda m: print('console:', m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: print('PAGEERROR', e))
        pg.goto(f'http://127.0.0.1:{port}/' + ('mansion_long.html?land=1' if LAND else 'mansion.html')); pg.wait_for_function('window.READY === true', timeout=60000)
        pg.evaluate("document.fonts.load('800 64px Montserrat')"); pg.evaluate("document.fonts.load('bold 62px Poppins')")
        pg.evaluate('tl => window.setTimeline(tl)', tl)
        if mode == 'stills':
            for t in [float(x) for x in sys.argv[3:]]:
                d = pg.evaluate('t => window.renderAt(t)', t)
                open(f'/home/claude/swt2/st_e{EP}_{t:05.1f}.jpg', 'wb').write(base64.b64decode(d.split(',')[1]))
        elif mode == 'thumb':
            t, title, color, part, outf = float(sys.argv[3]), sys.argv[4], sys.argv[5], sys.argv[6], sys.argv[7]
            d = pg.evaluate('([t,th]) => window.renderAt(t, {noCaps: true, thumb: th})', [t, {'title': title, 'color': color, 'part': part}])
            open(outf, 'wb').write(base64.b64decode(d.split(',')[1]))
        else:
            outf = sys.argv[3]; t0 = float(sys.argv[4]) if len(sys.argv) > 4 else 0; t1 = float(sys.argv[5]) if len(sys.argv) > 5 else tl['dur']
            ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
                                   '-c:v', 'libx264', '-crf', '21', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', outf], stdin=subprocess.PIPE)
            n0, n1 = int(round(t0 * 30)), int(round(t1 * 30)); st = time.time()
            for n in range(n0, n1):
                d = pg.evaluate('t => window.renderAt(t)', n / 30)
                ff.stdin.write(base64.b64decode(d.split(',')[1]))
                if (n - n0) % 300 == 0: print(n, round(time.time() - st), flush=True)
            ff.stdin.close(); ff.wait()
        b.close()
finally:
    srv.terminate()
