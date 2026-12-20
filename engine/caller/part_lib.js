
// ================= helpers =================
const SETS = {};
function newSet(name) { const g = new THREE.Group(); g.visible = false; scene.add(g); SETS[name] = g; return g; }
function floor(g, w, d, mat, y = 0) { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); f.rotation.x = -Math.PI / 2; f.position.y = y; f.receiveShadow = true; g.add(f); return f; }
function texCanvas(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); return t; }
const logTex = (a, b) => texCanvas(256, 256, (x, w, h) => { for (let i = 0; i < 8; i++) { const gr = x.createLinearGradient(0, i * 32, 0, i * 32 + 32); gr.addColorStop(0, b); gr.addColorStop(0.5, a); gr.addColorStop(1, b); x.fillStyle = gr; x.fillRect(0, i * 32, w, 32); x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(0, i * 32 + 30, w, 2); } }, [3, 2]);
const planks = texCanvas(256, 256, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#a8703f' : '#9a6335'; x.fillRect(i * 32, 0, 30, h); x.fillStyle = '#5a3620'; x.fillRect(i * 32 + 30, 0, 2, h); } }, [5, 5]);
function room(g, w, d, h, wallMat, floorMat, ceil = '#6b4226') {
  floor(g, w, d, floorMat);
  g.add(sh(at(box(w, h, 0.2, wallMat), 0, h / 2, -d / 2))); g.add(sh(at(box(0.2, h, d, wallMat), -w / 2, h / 2, 0))); g.add(sh(at(box(0.2, h, d, wallMat), w / 2, h / 2, 0)));
  g.add(at(box(w, 0.2, d, M(ceil)), 0, h, 0));
  for (let x = -w / 2 + 1.5; x < w / 2; x += 3) g.add(at(box(0.3, 0.3, d, M('#4a2c18')), x, h - 0.2, 0));
}
function painting(g, x, y, z, ry, w, h, colors) {
  const t = texCanvas(128, 96, (c) => { const gr = c.createLinearGradient(0, 0, 128, 96); colors.forEach((col, i) => gr.addColorStop(i / (colors.length - 1), col)); c.fillStyle = gr; c.fillRect(0, 0, 128, 96); c.fillStyle = 'rgba(255,255,255,0.3)'; c.beginPath(); c.moveTo(0, 96); c.lineTo(40, 40); c.lineTo(70, 70); c.lineTo(100, 30); c.lineTo(128, 96); c.fill(); });
  const f = box(w + 0.16, h + 0.16, 0.06, M('#5a3a22')); f.position.set(x, y, z); f.rotation.y = ry; g.add(f);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({map: t})); p.position.set(x, y, z); p.rotation.y = ry; p.translateZ(0.035); g.add(p);
}
function lampLight(g, x, y, z, col = '#ffc98a', inten = 10, dist = 8) { const L = new THREE.PointLight(col, inten, dist, 1.6); L.position.set(x, y, z); g.add(L); return L; }
function chair(g, x, z, ry, col = '#6b3b2a') { const c = new THREE.Group(); c.add(sh(at(box(0.7, 0.1, 0.7, M(col)), 0, 0.5, 0))); c.add(sh(at(box(0.7, 1.0, 0.1, M(col)), 0, 1.0, -0.33))); for (const a of [-0.3, 0.3]) for (const b of [-0.3, 0.3]) c.add(at(box(0.07, 0.5, 0.07, M('#3a2418')), a, 0.25, b)); c.position.set(x, 0, z); c.rotation.y = ry; g.add(c); return c; }
const snowWin = texCanvas(128, 128, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a3a8a'); gr.addColorStop(1, '#6a8ad8'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; for (let i = 0; i < 60; i++) { x.globalAlpha = 0.4 + (i % 5) * 0.12; x.beginPath(); x.arc((i * 37) % w, (i * 53) % h, 1 + (i % 3), 0, 7); x.fill(); } x.globalAlpha = 1; x.fillStyle = '#eef4ff'; x.fillRect(0, h - 14, w, 14); x.fillStyle = '#3a2418'; x.fillRect(w / 2 - 3, 0, 6, h); x.fillRect(0, h / 2 - 3, w, 6); });
function windowSnow(g, x, y, z, ry, w = 1.4, h = 1.6) { const fr = box(w + 0.2, h + 0.2, 0.1, M('#3a2418')); fr.position.set(x, y, z); fr.rotation.y = ry; g.add(fr); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: snowWin})); p.position.set(x, y, z); p.rotation.y = ry; p.translateZ(0.06); g.add(p); }
function rug(g, x, z, w, d, cols) { cols.forEach((c, i) => { const r = new THREE.Mesh(new THREE.PlaneGeometry(w - i * 0.3, d - i * 0.3), M(c)); r.rotation.x = -Math.PI / 2; r.position.set(x, 0.01 + i * 0.004, z); g.add(r); }); }

// ================= overlays =================
function dim(a) { oMain.fillStyle = `rgba(5,6,12,${a})`; oMain.fillRect(0, 0, W, H); }
function photo2d(t, d, S, flipAt, front, back) {
  dim(0.55); const k = ease(t / 0.6);
  const flip = flipAt == null ? 0 : Math.min(1, Math.max(0, (t - flipAt) / 0.5)); const sx = Math.abs(Math.cos(flip * Math.PI));
  o.save(); o.translate(OW / 2, 900); o.rotate(0.05); o.scale(sx * (0.9 + 0.1 * k), 0.9 + 0.1 * k);
  o.fillStyle = '#f6f0e2'; rr(-380, -420, 760, 800, 10); o.fill();
  if (flip < 0.5) { const g = o.createLinearGradient(0, -360, 0, 220); g.addColorStop(0, '#87c5ff'); g.addColorStop(1, '#ffd38a'); o.fillStyle = g; o.fillRect(-330, -370, 660, 580); front(); }
  else { o.fillStyle = '#2a2a6a'; o.font = 'italic 62px "DejaVu Serif", serif'; o.textAlign = 'center'; back.split('|').forEach((l, i, a) => o.fillText(l, 0, -20 + (i - (a.length - 1) / 2) * 88)); }
  o.restore();
}
function figure2d(x, y, s, body, hair, skin = '#f0cfae', long = false, faceless = false) {
  o.fillStyle = body; rr(x - 60 * s, y, 120 * s, 190 * s, 30 * s); o.fill();
  o.fillStyle = skin; o.beginPath(); o.arc(x, y - 55 * s, 55 * s, 0, 7); o.fill();
  o.fillStyle = hair; o.beginPath(); o.arc(x, y - 75 * s, 52 * s, Math.PI, 0); o.fill(); if (long) { o.fillRect(x - 55 * s, y - 75 * s, 22 * s, 110 * s); o.fillRect(x + 33 * s, y - 75 * s, 22 * s, 110 * s); }
  if (!faceless) { o.fillStyle = '#2a2018'; o.fillRect(x - 22 * s, y - 62 * s, 9 * s, 13 * s); o.fillRect(x + 13 * s, y - 62 * s, 9 * s, 13 * s); }
}
const GROUP5 = () => { figure2d(-250, -40, 0.72, '#8a1f2b', '#c4c4c4'); figure2d(-125, -30, 0.7, '#55606f', '#1a1414'); figure2d(0, -40, 0.72, '#1fa3a0', '#1a1418', '#f3d0b0', true); figure2d(125, -30, 0.7, '#e8a33d', '#f0c860', '#f6d6bb', true); figure2d(250, -50, 0.78, '#556b2f', '#2a2018', '#c98e66'); };
function note2d(t, text) {
  dim(0.6); const k = ease(t / 0.6);
  o.save(); o.translate(OW / 2, 880 + (1 - k) * 160); o.rotate(-0.05);
  o.fillStyle = '#fff6c9'; rr(-380, -340, 760, 680, 6); o.fill(); o.strokeStyle = 'rgba(120,150,255,0.35)'; o.lineWidth = 3; for (let y = -260; y < 320; y += 70) { o.beginPath(); o.moveTo(-350, y); o.lineTo(350, y); o.stroke(); }
  o.fillStyle = '#1d2a6e'; o.font = 'italic 54px "DejaVu Serif", serif'; o.textAlign = 'center'; text.split('|').forEach((l, i, a) => o.fillText(l, 0, -20 + (i - (a.length - 1) / 2) * 80));
  o.restore();
}
function rec2d(t, title, active) {
  const w = OW * 0.82, h = 300; o.save(); o.translate(OW / 2, 900); o.fillStyle = 'rgba(10,14,24,0.88)'; rr(-w / 2 - 30, -h / 2 - 100, w + 60, h + 190, 30); o.fill();
  o.fillStyle = '#ff4d5a'; o.beginPath(); o.arc(-w / 2 + 14, -h / 2 - 44, 13, 0, 7); o.fill();
  o.fillStyle = '#ffd23f'; o.font = '700 38px "DejaVu Sans Mono"'; o.textAlign = 'left'; o.fillText(title, -w / 2 + 40, -h / 2 - 30);
  for (let i = 0; i < 110; i++) { const x = -w / 2 + i * w / 110; const a = active ? (0.2 + 0.8 * Math.abs(Math.sin(i * 0.7 + t * 9) * Math.sin(i * 0.13 + t * 3))) : 0.05 + 0.04 * Math.abs(Math.sin(i + t * 5)); o.fillStyle = '#ffb35a'; o.fillRect(x, -a * h / 2, w / 110 - 3, a * h); }
  o.restore();
}
function doc2d(t, hiName) {
  dim(0.6); const k = ease(t / 0.6);
  o.save(); o.translate(OW / 2, 880 + (1 - k) * 140); o.rotate(0.03);
  o.fillStyle = '#fffaf0'; rr(-390, -520, 780, 1040, 8); o.fill();
  o.fillStyle = '#1d1d2e'; o.textAlign = 'center'; o.font = '800 52px "DejaVu Serif", serif'; o.fillText('CONFESSION', 0, -420);
  o.fillStyle = '#9aa0b5'; for (let i = 0; i < 9; i++) o.fillRect(-320, -340 + i * 48, i % 3 === 2 ? 420 : 640, 14);
  o.textAlign = 'left'; o.fillStyle = '#1d2a6e'; o.font = 'italic 56px "DejaVu Serif", serif'; o.fillText('Victor Hale', -320, 200); o.fillStyle = '#1d1d2e'; o.fillRect(-320, 215, 360, 4);
  if (hiName > 0) { o.globalAlpha = Math.min(1, hiName); o.fillStyle = 'rgba(255,60,60,0.22)'; rr(-340, 260, 520, 110, 10); o.fill(); o.fillStyle = '#b3121c'; o.font = 'italic 60px "DejaVu Serif", serif'; o.fillText('Ethan Cole', -320, 335); o.fillStyle = '#1d1d2e'; o.fillRect(-320, 350, 360, 4); o.globalAlpha = 1; }
  o.restore();
}
function stamp2d(t) { if (t < 0) return; const k = Math.min(1, t / 0.25); o.save(); o.translate(W / 2, LAND ? H * 0.32 : 560); o.rotate(-0.18); o.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); o.globalAlpha = k;
  o.strokeStyle = '#e0303a'; o.lineWidth = 12; rr(-330, -80, 660, 160, 14); o.stroke(); o.fillStyle = '#e0303a'; o.font = '900 92px Montserrat, Poppins'; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText('CASE CLOSED', 0, 6); o.restore(); }
function videoFrame(tt) { o.save(); o.strokeStyle = 'rgba(255,255,255,0.85)'; o.lineWidth = 6; const m = LAND ? 60 : 50; o.strokeRect(m, m * 3, W - 2 * m, H - m * 6);
  o.fillStyle = '#ff3a3a'; o.beginPath(); o.arc(m + 40, m * 3 + 50, 14, 0, 7); if (Math.floor(tt * 2) % 2 === 0) o.fill(); o.fillStyle = '#ffffff'; o.font = '700 40px "DejaVu Sans Mono"'; o.textAlign = 'left'; o.fillText('REC  VIDEO_LAST.MP4', m + 70, m * 3 + 64);
  o.textAlign = 'right'; o.fillText('3 DAYS AGO', W - m - 30, m * 3 + 64); o.restore(); }
function labels(S, t, spec) { // spec: [[lineIdx, word, label], ...] -> shows the label of the latest word spoken
  let cur = null; for (const [li, word, lab] of spec) { const l = S.lines[li]; if (!l) continue; const f = l.text.indexOf(word) / l.text.length; if (t >= l.s + (l.e - l.s) * f - 0.1) cur = lab; }
  if (!cur) return; o.save(); o.font = `800 ${LAND ? 52 : 58}px Montserrat, Poppins`; o.textAlign = 'center'; o.fillStyle = '#ffd23f'; o.lineWidth = 10; o.strokeStyle = '#0b0910'; o.lineJoin = 'round';
  const y = LAND ? H * 0.15 : 300; o.strokeText(cur, W / 2, y); o.fillText(cur, W / 2, y); o.restore(); }

// ================= shots =================
