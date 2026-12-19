"""Generate voice clips for an episode and build its timeline JSON (shots, line timing, captions, sfx)."""
import ssl, asyncio, json, subprocess, sys, os, re
import edge_tts, edge_tts.communicate as cm
cm.SSL_CTX = ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
sys.path.insert(0, '/home/claude/swt2')
from ep_mansion import EPISODES, VOICES, FILTERS

EP = sys.argv[1] if sys.argv[1] == 'L' else int(sys.argv[1])
D = f'/home/claude/swt2/vo/ep{EP}/'
os.makedirs(D, exist_ok=True)
GAP = 0.6 if EP == 'L' else 0.35  # silence between lines
import hashlib
def vf(spk, text): return D + hashlib.md5((spk + '|' + text).encode()).hexdigest()[:12] + '.wav'

def dur(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))

async def tts(text, spk, out):
    v, rate, pitch, flt = VOICES[spk]
    mp3 = out.replace('.wav', '.mp3')
    for attempt in range(3):
        try:
            await edge_tts.Communicate(text, v, rate=rate, pitch=pitch).save(mp3); break
        except Exception as e:
            if attempt == 2: raise
            await asyncio.sleep(2)
    af = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
    if flt: af += ',' + FILTERS[flt]
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-af', af, '-ar', '44100', '-ac', '1', out], check=True)

def chunks(text, n=7):
    words = text.split()
    out, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) >= n or (len(cur) >= 4 and re.search(r'[.?!…]$', w)):
            out.append(' '.join(cur)); cur = []
    if cur:
        if out and len(cur) <= 2: out[-1] += ' ' + ' '.join(cur)
        else: out.append(' '.join(cur))
    return out

async def main():
    shots = EPISODES[EP]
    jobs = []
    for si, (sid, lines, ex) in enumerate(shots):
        for li, (spk, text) in enumerate(lines):
            f = vf(spk, text)
            if not os.path.exists(f):
                await tts(text, spk, f)
    tl, t = [], 0.0
    for si, (sid, lines, ex) in enumerate(shots):
        start = t
        lt = ex.get('pre', 0.3)
        L = []
        for li, (spk, text) in enumerate(lines):
            f = vf(spk, text)
            d = dur(f)
            L.append({'spk': spk, 'text': text, 'file': f, 's': lt, 'e': lt + d})
            lt += d + GAP
        sdur = (L[-1]['e'] if L else lt) + ex.get('pad', 1.1 if EP == 'L' else 0.45)
        # captions: chunk each line proportional to word count
        caps = []
        for l in L:
            ch = chunks(l['text']); tot = sum(len(c.split()) for c in ch); cs = l['s']
            for c in ch:
                cd = (l['e'] - l['s']) * len(c.split()) / tot
                q = l['spk'] not in ('N', 'CN')
                caps.append([start + cs, start + cs + cd, c, q])
                cs += cd
        sfx = []
        for name, at in ex.get('sfx', []):
            if isinstance(at, str):
                m = re.match(r'L(\d+)(\+([\d.]+))?', at); lt0 = L[int(m.group(1))]['s'] + float(m.group(3) or 0)
            else: lt0 = at
            sfx.append([name, start + lt0])
        tl.append({'shot': sid, 'start': start, 'dur': sdur, 'lines': [{**l, 's': l['s'], 'e': l['e']} for l in L],
                   'caps': caps, 'sfx': sfx, 'card': ex.get('card')})
        t += sdur
    # hold captions until next caption (within shot) for readability
    allc = [c for s in tl for c in s['caps']]
    for i in range(len(allc) - 1):
        allc[i][1] = max(allc[i][1], min(allc[i + 1][0] - 0.05, allc[i][1] + 0.6))
    json.dump({'ep': EP, 'dur': t, 'shots': tl}, open(f'/home/claude/swt2/tl_ep{EP}.json', 'w'), indent=1)
    print(f'EP{EP} total {t:.1f}s, {len(tl)} shots')

asyncio.run(main())
