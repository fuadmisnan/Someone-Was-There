"""Build the full soundtrack for an episode from its timeline: voices, ambience per location, SFX, dark score, ducking."""
import numpy as np, wave, json, sys
EP = sys.argv[1] if sys.argv[1] == 'L' else int(sys.argv[1])
TL = json.load(open(f'/home/claude/swt2/tl_ep{EP}.json'))
SR = 44100; DUR = TL['dur']; N = int(SR * DUR) + SR
rng = np.random.default_rng(11)
t_all = np.arange(N) / SR

from scipy.signal import butter, sosfiltfilt
_SOS = {}
def lp(x, k):  # clean Butterworth lowpass at the moving-average's -3 dB point (no sidelobe hiss)
    fc = min(0.443 * SR / k, 0.45 * SR)
    if k not in _SOS: _SOS[k] = butter(4, fc, 'low', fs=SR, output='sos')
    return sosfiltfilt(_SOS[k], x) * (1.0 if k > 2 else 1.0)
def lpf(x, fc, order=4): return sosfiltfilt(butter(order, fc, 'low', fs=SR, output='sos'), x)
def noise(n): return rng.standard_normal(n)
def env_ad(n, a, d):
    t = np.arange(n) / SR; return np.minimum(t / max(a, 1e-4), 1) * np.exp(-t / d)
def place(buf, t0, sig, g=1.0):
    i = int(t0 * SR)
    if i < 0: sig = sig[-i:]; i = 0
    sig = sig[:max(0, len(buf) - i)]; buf[i:i + len(sig)] += sig * g

# ---------- ambience beds per location
SET = {'ext_police': 'ext', 'study_body': 'room', 'study_detail': 'room', 'lineup': 'room', 'dining_richard': 'room', 'living_emily': 'fire',
       'kitchen_margaret': 'maint', 'endcard': 'dark', 'study_photo': 'room', 'lab_call': 'cctv', 'richard_confess': 'room', 'cctv_rear': 'ext',
       'margaret_screen': 'maint', 'railway': 'ext', 'hotel_thomas': 'home', 'fifth_hint': 'dark', 'apartment_daniel': 'home', 'kitchen_tea': 'maint',
       'evidence_audio': 'cctv', 'emily_confess': 'cctv', 'hotel_empty': 'home', 'cctv_hall': 'cctv', 'fifth': 'dark', 'title': 'dark', 'chapter': 'dark'}
def LSET(sid):
    if sid.startswith('Lchap') or sid in ('Ltitle', 'L_cold_hall', 'L_fifth_hint2', 'L_fifth2'): return 'dark'
    for key, kind in [('ext', 'ext'), ('call', 'ext'), ('arrive', 'ext'), ('epilogue', 'ext'), ('cctv', 'cctv'), ('lab', 'cctv'), ('board', 'cctv'), ('audio', 'cctv'),
                      ('emily_board', 'cctv'), ('kitchen', 'maint'), ('tea', 'maint'), ('margaret', 'maint'), ('rail', 'ext'), ('hotel', 'home'), ('daniel', 'home'), ('living', 'fire'), ('emily2', 'fire'), ('fire', 'fire')]:
        if key in sid: return kind
    return 'room'
def bed(kind, n):
    t = np.arange(n) / SR
    if kind == 'ext':
        w = lp(noise(n), 300) * 5 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * t)); return w * 0.5 + lp(noise(n), 60) * 0.25
    if kind in ('ward', 'hall', 'room', 'fire'):
        hum = 0.05 * np.sin(2 * np.pi * 60 * t) + 0.03 * np.sin(2 * np.pi * 120 * t)
        return hum + lp(noise(n), 40) * 0.35
    if kind == 'maint':
        return 0.04 * np.sin(2 * np.pi * 60 * t) + 0.02 * np.sign(np.sin(2 * np.pi * 120 * t)) * 0.5 + lp(noise(n), 30) * 0.3
    if kind == 'rec':
        return 0.03 * np.sin(2 * np.pi * 50 * t) + lp(noise(n), 80) * 0.25
    if kind == 'cctv':
        return lp(noise(n), 12) * 0.35 + 0.03 * np.sin(2 * np.pi * 180 * t)
    if kind == 'home':
        return 0.03 * np.sin(2 * np.pi * 55 * t) + lp(noise(n), 120) * 0.7
    return lp(noise(n), 200) * 0.2  # dark
amb = np.zeros(N)
for s in TL['shots']:
    n = int(s['dur'] * SR); kind = SET.get(s['shot']) or LSET(s['shot'])
    seg = bed(kind, n); fade = np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (0.15 * SR)); place(amb, s['start'], seg * fade)
    if False:
        for k in np.arange(0.5, s['dur'], 2.7):  # distant monitor
            bn = int(0.09 * SR); tt = np.arange(bn) / SR; place(amb, s['start'] + k, np.sin(2 * np.pi * 1240 * tt) * env_ad(bn, 0.003, 0.04) * 0.05)

# ---------- SFX
def beep_run(n_beeps=7, gap=0.85):
    out = np.zeros(int((n_beeps * gap + 0.3) * SR))
    for i in range(n_beeps):
        bn = int(0.12 * SR); tt = np.arange(bn) / SR; s = np.sin(2 * np.pi * 1000 * tt) * env_ad(bn, 0.002, 0.08); j = int(i * gap * SR); out[j:j + bn] += s
    return out * 0.35
def flicker(d=2.5):
    n = int(d * SR); t = np.arange(n) / SR
    buzz = np.sign(np.sin(2 * np.pi * 120 * t)) * 0.05
    gate = (np.sin(t * 37) > 0.55) | (np.sin(t * 11.3) > 0.9)
    clicks = np.zeros(n); idx = np.where(np.diff(gate.astype(int)) != 0)[0]
    for i in idx: clicks[i:i + 200] += noise(min(200, n - i)) * 0.3 * np.exp(-np.arange(min(200, n - i)) / 40)
    return buzz * (~gate) + clicks
def sting(d=3.0):
    n = int(d * SR); t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * t + 0.3 * np.sin(2 * np.pi * 5 * t)) for f in (311, 330, 466, 622)) / 4
    return (s * np.minimum(t / 0.05, 1) * np.exp(-t / 1.2) * 0.5 + lp(noise(n), 5) * np.exp(-t / 0.4) * 0.4)
def hit():
    n = int(1.6 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (45 + 60 * np.exp(-t * 8)) * t) * np.exp(-t / 0.5) * 0.9 + lp(noise(n), 3) * np.exp(-t / 0.08) * 0.5
def boom():
    n = int(3.0 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(38 + 40 * np.exp(-t * 3)) / SR) * np.exp(-t / 1.1) * 0.9 + lp(noise(n), 50) * np.exp(-t / 0.6) * 0.3
def ring(cycles=2):
    out = np.zeros(int(cycles * 3.0 * SR))
    for c in range(cycles):
        for burst in (0, 0.55):
            n = int(0.4 * SR); t = np.arange(n) / SR
            s = (np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 480 * t)) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 20 * t))) * 0.25
            j = int((c * 3.0 + burst) * SR); out[j:j + n] += s
    return out
def breath():
    out = np.zeros(int(3.2 * SR))
    for st in (0, 1.6):
        n = int(1.1 * SR); x = lp(noise(n), 25); x = x - lp(x, 400); t = np.arange(n) / SR
        j = int(st * SR); out[j:j + n] += x * np.sin(np.pi * t / 1.1) * 0.9
    return out
def hangup():
    n1 = int(0.08 * SR); c = noise(n1) * np.exp(-np.arange(n1) / 300) * 0.5
    n2 = int(1.4 * SR); t = np.arange(n2) / SR; tone = np.sin(2 * np.pi * 480 * t) * 0.08 * (np.sin(2 * np.pi * 2 * t) > 0)
    return np.concatenate([c, np.zeros(int(0.2 * SR)), tone])
def drop():
    n = int(0.6 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 180 * t) * np.exp(-t / 0.05) + lp(noise(n), 4) * np.exp(-t / 0.03)) * 0.8
def chime():
    out = np.zeros(int(2.2 * SR))
    for j, f in ((0, 784), (0.5, 622)):
        n = int(1.5 * SR); t = np.arange(n) / SR; s = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t / 0.5) * 0.35
        i = int(j * SR); out[i:i + n] += s
    return out
def powerdown():
    n = int(1.4 * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * np.cumsum(220 * np.exp(-t * 2.5) + 30) / SR) * np.exp(-t / 0.7) * 0.3
    th = np.zeros(n); k = int(0.05 * SR); th[:k] = lp(noise(k), 3) * 0.8
    return s + th + hit()[:n] * 0.5
def powerup():
    n = int(1.2 * SR); t = np.arange(n) / SR
    c = np.zeros(n); c[:400] = noise(400) * 0.5
    return c + np.sin(2 * np.pi * 120 * t) * np.minimum(t / 0.8, 1) * 0.06
def static():
    n = int(0.9 * SR); t = np.arange(n) / SR; return lpf(noise(n), 1800) * np.exp(-t / 0.25) * 0.18
def lock():
    out = np.zeros(int(0.6 * SR))
    for j, g in ((0, 1.0), (0.12, 0.7)):
        n = int(0.05 * SR); x = noise(n) * np.exp(-np.arange(n) / 120); i = int(j * SR); out[i:i + n] += x * g
    return out * 0.6
SFX = {'lock': lock, 'flicker': flicker, 'beeps': beep_run, 'sting': sting, 'hit': hit, 'boom': boom, 'ring': ring, 'breath': breath, 'hangup': hangup,
       'drop': drop, 'chime': chime, 'powerdown': powerdown, 'powerup': powerup, 'static': static}
sfx = np.zeros(N)
for s in TL['shots']:
    for name, at in s['sfx']: place(sfx, at, SFX[name]())

# ---------- dark score: slow minor pad, rising toward the end of the episode
def note(m): return 440 * 2 ** ((m - 69) / 12)
score = np.zeros(N); chords = [[50, 53, 57, 62], [46, 50, 53, 58], [48, 52, 55, 60], [45, 49, 52, 57]]
seg = 6.0
for i, t0 in enumerate(np.arange(0, DUR, seg)):
    n = int((seg + 1.5) * SR); t = np.arange(n) / SR
    pad = sum(np.sin(2 * np.pi * note(m) * t + 0.4 * np.sin(2 * np.pi * 0.2 * t)) for m in chords[i % 4]) / 4
    e = np.minimum(t / 1.5, 1) * np.minimum((seg + 1.5 - t) / 1.5, 1)
    place(score, t0, pad * e * 0.16)
score += 0.06 * np.sin(2 * np.pi * 36.7 * t_all) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.07 * t_all))
rise = np.clip((t_all - (DUR - 18)) / 14, 0, 1); score *= 0.7 + 0.8 * rise
# heartbeat under the last shots before the end card
last = TL['shots'][-2]
for k in np.arange(last['start'], last['start'] + last['dur'], 0.8):
    for off, g in ((0, 1.0), (0.22, 0.6)):
        n = int(0.2 * SR); tt = np.arange(n) / SR; place(sfx, k + off, np.sin(2 * np.pi * (52 + 35 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 20) * 0.5 * g)

# ---------- voices
vo = np.zeros(N)
for s in TL['shots']:
    for l in s['lines']:
        with wave.open(l['file']) as w: x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
        place(vo, s['start'] + l['s'], x / (np.abs(x).max() + 1e-9) * 0.9)
env = lp(np.abs(vo), 4410); env = np.clip(env / 0.05, 0, 1); env = lp(env, 8820)
bg = lpf((amb * 0.55 + score * 0.9) * (1 - 0.55 * env) + sfx * (1 - 0.25 * env) * 0.9, 5000)
mix = bg + vo * 1.0
mix = mix[:int(DUR * SR)]
fl = int(0.6 * SR); mix[-fl:] *= np.linspace(1, 0, fl)
mix /= np.abs(mix).max() * 1.06; mix = np.tanh(mix * 1.2) / np.tanh(1.2)
pcm = (np.stack([mix, mix], 1) * 32000).astype(np.int16)
with wave.open(f'/home/claude/swt2/mix_ep{EP}.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ep', EP, 'audio', round(DUR, 1))
