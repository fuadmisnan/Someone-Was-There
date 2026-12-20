import json, sys, subprocess, glob, os, cv2, numpy as np
ep = sys.argv[1]; T = json.load(open(f'/home/claude/swt4/tl_ep{ep}.json'))
ts = []
for s in T['shots']:
    if s['lines']: l = s['lines'][min(1, len(s['lines']) - 1)]; ts.append(round(s['start'] + (l['s'] + l['e']) / 2, 1))
    else: ts.append(round(s['start'] + s['dur'] * 0.6, 1))
for f in glob.glob(f'/home/claude/swt4/st_e{ep}_*.jpg'): os.remove(f)
r = subprocess.run([sys.executable, 'render.py', ep, 'stills'] + [str(x) for x in ts], cwd='/home/claude/swt4', capture_output=True, text=True)
print('\n'.join(l for l in (r.stdout + r.stderr).splitlines() if 'GL Driver' not in l and '404' not in l)[-1500:])
fs = sorted(glob.glob(f'/home/claude/swt4/st_e{ep}_*.jpg')); land = ep == 'L'
sz = (480, 270) if land else (270, 480)
im = [cv2.resize(cv2.imread(f), sz) for f in fs]
for i, f in enumerate(fs): cv2.putText(im[i], f.split('_')[-1][:-4], (6, 22), 0, 0.6, (0, 255, 255), 2)
per = 4 if land else 6
while len(im) % per: im.append(np.zeros_like(im[0]))
rows = [np.hstack(im[i:i + per]) for i in range(0, len(im), per)]
for k in range(0, len(rows), 4): cv2.imwrite(f'/home/claude/swt4/sheet_{ep}_{k // 4}.jpg', np.vstack(rows[k:k + 4]))
print(len(fs), 'stills')
