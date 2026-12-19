
// ================= NO ONE LEFT THE CABIN: people =================
let BLOOD = null;
const ETHAN = person({top: '#d9d2c4', coat: '#2f5f9f', pants: '#2b2f45', hair: 'short', hairColor: '#4a3020', skin: '#e2b48c',
  extra: (hips, arms) => { BLOOD = cyl(0.165, 0.17, 0.3, M('#b3121c'), 16); BLOOD.position.y = -0.62; BLOOD.visible = false; arms[1].children[0] ? arms[1].add(BLOOD) : arms[1].add(BLOOD); }});
const ETHAN_Y = person({top: '#3a5a8c', pants: '#22283a', tie: '#14182a', hair: 'short', hairColor: '#5a3a20', skin: '#e8bd95'});
const ETHAN_P = person({top: '#ef7a2c', pants: '#ef7a2c', hair: 'short', hairColor: '#4a3020', skin: '#e2b48c'});
const VICTOR = person({top: '#8a1f2b', pants: '#3a3a44', hair: 'short', hairColor: '#c4c4c4', skin: '#f0c9a8'});
const DANIEL = person({top: '#55606f', pants: '#3f4754', tie: '#d4a53c', glasses: true, hair: 'short', hairColor: '#1a1414', skin: '#e8c09a'});
const SARAH = person({top: '#1fa3a0', pants: '#2b2f45', hair: 'long', hairColor: '#1a1418', skin: '#f3d0b0', shoe: '#3a2020'});
const LAURA = person({top: '#e8a33d', pants: '#3a3a55', hair: 'long', hairColor: '#f0c860', skin: '#f6d6bb'});
const MICHAEL = person({top: '#556b2f', pants: '#2e3324', hair: 'short', hairColor: '#2a2018', skin: '#c98e66', scale: 1.05});
const OLIVIA = person({top: '#c0394b', skirt: '#c0394b', hair: 'long', hairColor: '#8a3b22', skin: '#f3d3b8'});
const FIGURE = person({top: '#141218', pants: '#141218', skin: '#141218', hood: true, faceless: true, shoe: '#0c0b0f', shadow: false});
const PEOPLE = [ETHAN, ETHAN_Y, ETHAN_P, VICTOR, DANIEL, SARAH, LAURA, MICHAEL, OLIVIA, FIGURE];
const CHARMAP = {ETHAN, VICTOR, DANIEL, SARAH, LAURA, MICHAEL, OLIVIA, FIGURE};
const glowW = new THREE.PointLight('#a9c4ff', 0, 3.5, 2); scene.add(glowW);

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

// ---- EXTERIOR: log cabin in a snowstorm
const CEXT = newSet('ext');
{
  const g = CEXT; floor(g, 220, 220, M('#e6eeff'));
  const road = new THREE.Mesh(new THREE.PlaneGeometry(4, 60), M('#c9d3ea')); road.rotation.x = -Math.PI / 2; road.position.set(5.5, 0.01, 10); g.add(road);
  const cab = new THREE.Group(); const logs = new THREE.MeshLambertMaterial({map: logTex('#b06a36', '#7a4422')});
  cab.add(sh(at(box(12, 5.6, 8, logs), 0, 2.8, 0)));
  for (const s of [-1, 1]) { const r = box(7.2, 0.35, 9.2, M('#f4f8ff')); r.position.set(s * 3.1, 7.0, 0); r.rotation.z = -s * 0.62; cab.add(sh(r)); const r2 = box(7.0, 0.3, 9.0, M('#5a2f22')); r2.position.set(s * 3.05, 6.82, 0); r2.rotation.z = -s * 0.62; cab.add(r2); }
  const gable = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 6.0, 3.6, 3), logs); gable.rotation.set(Math.PI / 2, 0, 0); gable.scale.set(1, 1, 1);
  const tri = new THREE.Shape(); tri.moveTo(-6, 0); tri.lineTo(6, 0); tri.lineTo(0, 3.9); tri.lineTo(-6, 0);
  for (const z of [4.0, -4.0]) { const m = new THREE.Mesh(new THREE.ShapeGeometry(tri), new THREE.MeshLambertMaterial({map: logTex('#b06a36', '#7a4422'), side: THREE.DoubleSide})); m.position.set(0, 5.6, z + (z > 0 ? 0.01 : -0.01)); cab.add(m); }
  cab.add(sh(at(box(1.0, 3, 1.0, M('#8f8a99')), 3.5, 7.6, -1)));
  cab.add(sh(at(box(12.4, 0.3, 2.4, M('#7a4422')), 0, 0.15, 5.2))); for (const x of [-5.8, -2, 2, 5.8]) cab.add(sh(at(cyl(0.15, 0.15, 3, M('#6a3a1e')), x, 1.5, 6.2)));
  cab.add(sh(at(box(12.6, 0.25, 2.6, M('#f4f8ff')), 0, 3.05, 5.2)));
  cab.add(at(box(1.5, 2.6, 0.1, M('#5a2a18')), 0, 1.3, 4.03));
  CEXT.wins = [];
  for (const [x, y] of [[-4, 1.8], [-2.2, 1.8], [2.2, 1.8], [4, 1.8], [-2.6, 6.4], [2.6, 6.4]]) { const w = box(1.3, 1.3, 0.1, B('#ffcf6a')); w.position.set(x, y, 4.04); cab.add(w); CEXT.wins.push(w); cab.add(at(box(1.5, 0.12, 0.2, M('#f4f8ff')), x, y - 0.72, 4.1)); }
  cab.position.set(0, 0, -14); g.add(cab); CEXT.cab = cab;
  CEXT.winL = [lampLight(g, -3, 1.8, -8.5, '#ffb35a', 26, 10), lampLight(g, 3, 1.8, -8.5, '#ffb35a', 26, 10), lampLight(g, 0, 3.2, -7.8, '#ffd9a0', 18, 9)];
  // pines
  let sd = 7; const rnd = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 70; i++) { const a = rnd() * Math.PI * 2, r = 14 + rnd() * 40; const x = Math.cos(a) * r, z = -14 + Math.sin(a) * r * 0.8; if (z > -10 && Math.abs(x) < 18) continue; if (Math.abs(x - 5.5) < 4 && z > -8) continue;
    const t = new THREE.Group(); const s = 0.8 + rnd() * 0.9; t.add(at(cyl(0.18, 0.25, 1.2, M('#4a2c18')), 0, 0.6, 0));
    for (let k = 0; k < 3; k++) { t.add(sh(at(new THREE.Mesh(new THREE.ConeGeometry(1.6 - k * 0.4, 2.0, 8), M(['#1f7a55', '#23905f', '#2aa36a'][k], {flatShading: true})), 0, 1.6 + k * 1.1, 0))); t.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.7 - k * 0.15, 0.6, 8), M('#ffffff')), 0, 2.35 + k * 1.1, 0)); }
    t.scale.setScalar(s * 1.6); t.position.set(x, 0, z); g.add(t); }
  // Ethan's car
  const car = new THREE.Group(); car.add(sh(at(box(1.9, 0.6, 4.2, M('#d0342c')), 0, 0.65, 0))); car.add(sh(at(box(1.7, 0.6, 2.2, M('#b02a24')), 0, 1.25, -0.2))); car.add(at(box(1.72, 0.45, 2.0, B('#1a2238')), 0, 1.27, -0.2)); car.add(at(box(1.75, 0.15, 2.1, M('#ffffff')), 0, 1.6, -0.2));
  for (const [x, z] of [[-0.95, 1.4], [0.95, 1.4], [-0.95, -1.4], [0.95, -1.4]]) { const w = cyl(0.36, 0.36, 0.25, M('#111'), 18); w.rotation.z = Math.PI / 2; w.position.set(x, 0.36, z); car.add(w); }
  for (const x of [-0.6, 0.6]) car.add(at(box(0.35, 0.18, 0.05, B('#fff6c8')), x, 0.7, 2.11));
  car.position.set(5.5, 0, -2); car.rotation.y = 0.15; sh(car); g.add(car); CEXT.car = car;
  CEXT.head = new THREE.SpotLight('#fff6c8', 0, 30, 0.5, 0.5, 1.2); CEXT.head.position.set(5.6, 0.8, 0.2); CEXT.head.target.position.set(4, 0, 12); g.add(CEXT.head); g.add(CEXT.head.target);
  g.add(new THREE.HemisphereLight('#a9b8ff', '#c8d4ff', 1.0));
  const moon = new THREE.DirectionalLight('#c4c8ff', 1.1); moon.position.set(-20, 30, 20); moon.castShadow = true; moon.shadow.mapSize.set(1024, 1024); Object.assign(moon.shadow.camera, {left: -25, right: 25, top: 25, bottom: -25}); g.add(moon);
}
// falling snow (used outside; heavy in the storm)
const SNOW = (() => { const n = 2200, pos = new Float32Array(n * 3), base = new Float32Array(n * 3);
  let sd = 3; const rnd = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) { base[i * 3] = -22 + rnd() * 44; base[i * 3 + 1] = rnd() * 16; base[i * 3 + 2] = -32 + rnd() * 48; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({color: '#ffffff', size: 0.09, transparent: true, opacity: 0.95})); CEXT.add(pts);
  return {pts, set(t, wind = 0.3, speed = 1.2) { for (let i = 0; i < n; i++) { pos[i * 3 + 1] = ((base[i * 3 + 1] - t * speed * (0.7 + (i % 7) * 0.08)) % 16 + 16) % 16;
    pos[i * 3] = ((base[i * 3] + 22 + t * wind * 3 + Math.sin(t * 0.8 + i) * 0.3) % 44 + 44) % 44 - 22; pos[i * 3 + 2] = base[i * 3 + 2]; }
    geo.attributes.position.needsUpdate = true; pts.material.size = wind > 1 ? 0.13 : 0.09; } }; })();
function cabinLights(on) { CEXT.wins.forEach(w => w.material.color.set(on ? '#ffcf6a' : '#20264a')); CEXT.winL.forEach(l => l.intensity = on ? (l.position.y > 3 ? 18 : 26) : 0); }

// ---- LIVING ROOM: stone fireplace, staircase, door under the stairs
const LIV = newSet('living');
{
  const g = LIV; room(g, 12, 10, 4.4, new THREE.MeshLambertMaterial({map: logTex('#c27a40', '#8a5028')}), new THREE.MeshLambertMaterial({map: planks}));
  rug(g, -0.8, -0.6, 4.8, 3.4, ['#b8323f', '#f0b43c', '#1f7a8c']);
  const stone = texCanvas(128, 128, (x, w, h) => { x.fillStyle = '#7d7889'; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { x.fillStyle = ['#9a95a8', '#8a8597', '#a8a2b5', '#6f6a7c'][i % 4]; x.beginPath(); x.ellipse((i * 41) % w, (i * 29) % h, 10 + i % 7, 7 + i % 5, 0, 0, 7); x.fill(); } }, [2, 2]);
  g.add(sh(at(box(3.4, 2.6, 0.9, new THREE.MeshLambertMaterial({map: stone})), -1.0, 1.3, -4.55))); g.add(sh(at(box(1.8, 1.9, 0.7, new THREE.MeshLambertMaterial({map: stone})), -1.0, 3.5, -4.65)));
  g.add(sh(at(box(3.8, 0.18, 1.1, M('#5a3018')), -1.0, 2.65, -4.4)));
  const fire = box(1.5, 0.9, 0.1, B('#ff7a1a')); fire.position.set(-1.0, 0.65, -4.06); g.add(fire); const fire2 = box(0.9, 0.5, 0.1, B('#ffd23f')); fire2.position.set(-1.0, 0.5, -4.0); g.add(fire2);
  LIV.fire = lampLight(g, -1.0, 1.0, -3.3, '#ff8a3c', 18, 9);
  for (const [x, c] of [[-1.8, '#ffd23f'], [-0.2, '#ff5a6e']]) g.add(at(cyl(0.06, 0.06, 0.28, M(c)), x, 2.88, -4.3));
  // sofa (left) and armchair (right)
  const sofa = new THREE.Group(); sofa.add(sh(at(box(3, 0.45, 1.0, M('#2a8c82')), 0, 0.42, 0))); sofa.add(sh(at(box(3, 0.85, 0.28, M('#2a8c82')), 0, 0.9, -0.45))); for (const sx of [-1.5, 1.5]) sofa.add(sh(at(box(0.28, 0.7, 1.0, M('#237a71')), sx, 0.6, 0)));
  sofa.position.set(-4.6, 0, -0.4); sofa.rotation.y = Math.PI / 2; g.add(sofa);
  g.add(sh(at(box(1.0, 0.9, 1.0, M('#d9573e')), 2.2, 0.45, -1.8))); g.add(sh(at(box(1.0, 0.9, 0.25, M('#c24a33')), 2.2, 1.0, -2.25)));
  g.add(sh(at(box(1.6, 0.4, 0.8, M('#6b3a22')), -1.6, 0.2, 0.6)));
  // staircase on the right wall, rising toward the back
  for (let i = 0; i < 11; i++) g.add(sh(at(box(1.6, 0.4 * (i + 1), 0.55, M('#8a5530')), 5.1, 0.2 * (i + 1), 2.8 - i * 0.55)));
  for (let i = 0; i < 11; i += 2) g.add(at(cyl(0.04, 0.04, 1.0, M('#4a2c18')), 4.35, 0.4 * (i + 1) + 0.5, 2.8 - i * 0.55));
  const rail = box(0.08, 0.08, 6.4, M('#4a2c18')); rail.position.set(4.35, 3.0, -0.0); rail.rotation.x = 0.63; g.add(rail);
  const ud = box(1.2, 2.3, 0.08, M('#3a1e10')); ud.position.set(4.9, 1.15, -4.86); g.add(ud); LIV.udoor = ud; g.add(at(sph(0.06, M('#d4af37')), 4.5, 1.15, -4.8));
  windowSnow(g, -5.88, 2.1, -2.6, Math.PI / 2); windowSnow(g, -5.88, 2.1, 1.6, Math.PI / 2);
  painting(g, 1.8, 2.6, -4.88, 0, 1.8, 1.2, ['#ff9a5a', '#ff5a8a', '#5a8aff']);
  const ch = new THREE.Group(); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; ch.add(at(sph(0.1, B('#fff0c0')), Math.cos(a) * 0.7, 0, Math.sin(a) * 0.7)); } ch.add(at(new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.05, 6, 24), M('#3a2418')), 0, 0, 0)); ch.children[ch.children.length - 1].rotation.x = Math.PI / 2;
  ch.position.set(-0.5, 3.6, -0.5); g.add(ch); LIV.chand = lampLight(g, -0.5, 3.4, -0.5, '#ffd9a0', 22, 12);
  g.add(at(cyl(0.25, 0.3, 0.45, B('#ffe0a8')), -5.2, 1.7, -2.0)); LIV.lamp = lampLight(g, -4.9, 1.9, -1.8, '#ffd29a', 12, 7);
  LIV.hemi = new THREE.HemisphereLight('#ffe7c4', '#3a2420', 0.95); g.add(LIV.hemi);
  LIV.key = new THREE.SpotLight('#fff1d6', 60, 16, 0.9, 0.6, 1.2); LIV.key.position.set(1.5, 4.2, 3); LIV.key.target.position.set(-0.5, 0.5, -2); LIV.key.castShadow = true; LIV.key.shadow.mapSize.set(1024, 1024); g.add(LIV.key); g.add(LIV.key.target);
}
function livLights(k) { LIV.hemi.intensity = 0.95 * k; LIV.key.intensity = 60 * k; LIV.chand.intensity = 22 * k; LIV.lamp.intensity = 12 * k; }
// ---- DINING ROOM
const DIN = newSet('dining');
{
  const g = DIN; room(g, 11, 9, 4.0, new THREE.MeshLambertMaterial({map: logTex('#3a8c86', '#2a6a66')}), new THREE.MeshLambertMaterial({map: planks}));
  g.add(sh(at(box(5.0, 0.12, 1.4, M('#7a4422')), 0, 1.0, 0))); g.add(sh(at(box(5.1, 0.04, 1.5, M('#f6ecd8')), 0, 1.07, 0)));
  for (const x of [-2.0, 2.0]) g.add(at(box(0.18, 0.95, 0.18, M('#4a2818')), x, 0.48, 0));
  for (const x of [-1.4, 0, 1.4]) { chair(g, x, -1.05, 0, '#c0394b'); chair(g, x, 1.05, Math.PI, '#c0394b'); }
  chair(g, -3.0, 0, Math.PI / 2, '#7a1f2b'); chair(g, 3.0, 0, -Math.PI / 2, '#c0394b');
  for (const x of [-1.0, 0.6]) { g.add(at(cyl(0.05, 0.07, 0.35, M('#d4af37')), x, 1.27, 0)); g.add(at(sph(0.05, B('#ffd27a')), x, 1.48, 0)); }
  for (const [x, z] of [[-1.4, -0.45], [0, -0.45], [1.4, -0.45], [-1.4, 0.45], [0, 0.45], [1.4, 0.45], [-2.3, 0]]) { g.add(at(cyl(0.18, 0.18, 0.02, M('#ffffff'), 18), x, 1.09, z)); g.add(at(cyl(0.04, 0.03, 0.2, M('#ffd27a', {transparent: true, opacity: 0.7})), x + 0.22, 1.19, z)); }
  const env = box(0.5, 0.05, 0.34, M('#e9d3a0')); env.position.set(-1.9, 1.11, 0.15); g.add(env); DIN.env = env;
  const ch = new THREE.Group(); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; ch.add(at(sph(0.09, B('#fff0c0')), Math.cos(a) * 0.9, 0, Math.sin(a) * 0.5)); } ch.position.set(0, 3.2, 0); g.add(ch); lampLight(g, 0, 3.0, 0, '#ffd9a0', 22, 10);
  windowSnow(g, -2.0, 2.2, -4.38, 0); windowSnow(g, 2.0, 2.2, -4.38, 0);
  painting(g, -5.38, 2.2, 0, Math.PI / 2, 2.0, 1.3, ['#ffd23f', '#ff7a5a', '#c0394b']);
  g.add(new THREE.HemisphereLight('#ffe7c4', '#2a2430', 0.95));
  const k = new THREE.SpotLight('#fff1d6', 55, 14, 0.9, 0.6, 1.2); k.position.set(2, 3.8, 3); k.target.position.set(0, 0.8, 0); k.castShadow = true; g.add(k); g.add(k.target);
}
// ---- STUDY: desk, computer, recorder, the body
const STU = newSet('study');
{
  const g = STU; room(g, 9, 9, 3.8, new THREE.MeshLambertMaterial({map: logTex('#3c5a9a', '#2c4478')}), new THREE.MeshLambertMaterial({map: planks}));
  rug(g, 0.6, 0, 4, 3, ['#e8a33d', '#b8323f', '#f0d27a']);
  g.add(sh(at(box(2.6, 0.12, 1.2, M('#5a3220')), 0, 1.05, -2.6))); for (const lx of [-1.1, 1.1]) g.add(sh(at(box(0.32, 1.0, 1.1, M('#4a2818')), lx, 0.5, -2.6)));
  const mon = box(0.95, 0.6, 0.06, M('#1a1a1f')); mon.position.set(-0.4, 1.5, -2.95); g.add(mon); STU.mon = mon; const scr = box(0.88, 0.52, 0.02, B('#7fd0ff')); scr.position.set(-0.4, 1.5, -2.91); g.add(scr); STU.scr = scr;
  const rec = new THREE.Group(); rec.add(at(box(0.22, 0.06, 0.12, M('#1a1a22')), 0, 0, 0)); const led = sph(0.02, B('#ff2a2a')); led.position.set(0.08, 0.035, 0.05); rec.add(led); rec.position.set(0.7, 1.14, -2.35); g.add(rec); STU.rec = rec; STU.led = led;
  const lamp = new THREE.Group(); lamp.add(at(cyl(0.04, 0.04, 0.4, M('#c9a23c')), 0, 0.2, 0)); const shade = cyl(0.12, 0.22, 0.16, B('#3ddc84')); shade.position.y = 0.42; lamp.add(shade); lamp.position.set(0.9, 1.11, -2.85); g.add(lamp); lampLight(g, 0.9, 1.6, -2.6, '#ffe2a8', 7, 5);
  chair(g, 0, -3.4, 0, '#7a2a2a');
  const sb = new THREE.Group(); const cols = ['#c0392b', '#2980b9', '#27ae60', '#f39c12', '#8e44ad', '#16a085', '#e8d5a3'];
  for (let lv = 0; lv < 5; lv++) { sb.add(at(box(0.45, 0.06, 3.2, M('#5a3a22')), 0, lv * 0.6, 0)); for (let i = 0; i < 14; i++) { const bh = 0.36 + ((i * 5 + lv) % 4) * 0.04; sb.add(at(box(0.32, bh, 0.16, M(cols[(i + lv * 3) % cols.length])), 0, lv * 0.6 + bh / 2 + 0.03, -1.4 + i * 0.21)); } }
  sb.position.set(-4.2, 0.3, 0); sh(sb); g.add(sb);
  windowSnow(g, 2.4, 2.2, -4.38, 0, 1.6, 1.4);
  const door = box(1.2, 2.4, 0.08, M('#5a3220')); door.position.set(-2.4, 1.2, 4.38); g.add(door);
  g.add(new THREE.HemisphereLight('#ffe7c4', '#2a2430', 0.9));
  const k = new THREE.SpotLight('#fff1d6', 55, 14, 0.9, 0.6, 1.2); k.position.set(1.2, 3.6, 2.4); k.target.position.set(0.6, 0, -1.2); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); g.add(k); g.add(k.target);
}
// ---- UPSTAIRS: corridor ending in the storage room
const UPS = newSet('upstairs');
{
  const g = UPS; floor(g, 8, 26, new THREE.MeshLambertMaterial({map: planks}));
  const lw = new THREE.MeshLambertMaterial({map: logTex('#b8743e', '#86502a')});
  for (const sx of [-1, 1]) g.add(sh(at(box(0.2, 3.4, 12, lw), sx * 1.8, 1.7, 0)));
  g.add(at(box(3.6, 0.2, 12, M('#6b4226')), 0, 3.4, 0));
  const run = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 12), M('#1f7a8c')); run.rotation.x = -Math.PI / 2; run.position.y = 0.01; g.add(run);
  for (const z of [3, -1]) for (const sx of [-1, 1]) { const d = box(0.08, 2.3, 1.0, M('#5a3220')); d.position.set(sx * 1.72, 1.15, z); g.add(d); }
  for (const z of [4.5, 0.8, -3]) { g.add(at(sph(0.09, B('#ffd38a')), 0, 3.2, z)); lampLight(g, 0, 3.0, z, '#ffc98a', 7, 6); }
  // storage room (z -6 .. -12)
  g.add(sh(at(box(0.2, 3.4, 6, lw), -3.5, 1.7, -9))); g.add(sh(at(box(0.2, 3.4, 6, lw), 3.5, 1.7, -9))); g.add(sh(at(box(7, 3.4, 0.2, lw), 0, 1.7, -12)));
  for (const sx of [-1, 1]) g.add(sh(at(box(1.7, 3.4, 0.2, lw), sx * 2.65, 1.7, -6)));
  g.add(at(box(7, 0.2, 6, M('#5a3820')), 0, 3.4, -9));
  for (const sx of [-1, 1]) { const sh_ = new THREE.Group(); for (let lv = 0; lv < 4; lv++) { sh_.add(at(box(0.6, 0.06, 4.4, M('#6a4428')), 0, 0.3 + lv * 0.75, 0)); for (let i = 0; i < 5; i++) sh_.add(at(box(0.5, 0.4 + (i % 3) * 0.1, 0.6, M(['#d9a066', '#c48a50', '#e8b878', '#a8703f'][(i + lv) % 4])), 0, 0.55 + lv * 0.75, -1.8 + i * 0.9)); } sh_.position.set(sx * 3.0, 0, -9); sh(sh_); g.add(sh_); }
  const trunk = sh(at(box(1.4, 0.8, 0.8, M('#7a3a22')), 0.3, 0.4, -10.8)); g.add(trunk);
  const env2 = box(0.5, 0.05, 0.36, M('#e9d3a0')); env2.position.set(0.3, 0.83, -10.7); g.add(env2); UPS.env = env2;
  UPS.bulb = at(sph(0.12, B('#fff1c4')), 0, 2.8, -9); g.add(UPS.bulb); g.add(at(cyl(0.01, 0.01, 0.5, M('#222')), 0, 3.1, -9)); UPS.bL = lampLight(g, 0, 2.6, -9, '#ffe2b0', 22, 9);
  g.add(new THREE.HemisphereLight('#ffe7c4', '#2a2420', 0.85));
}
// ---- POLICE OFFICE (flashback, ten years ago)
const OFF = newSet('office');
{
  const g = OFF; room(g, 9, 9, 3.4, M('#6e8fa8'), M('#5a6070'), '#d8dde2');
  g.add(sh(at(box(2.4, 0.08, 1.2, M('#6a5040')), 0, 1.0, -1.8))); for (const lx of [-1.0, 1.0]) g.add(sh(at(box(0.3, 1.0, 1.1, M('#4a3a30')), lx, 0.5, -1.8)));
  for (let i = 0; i < 4; i++) g.add(at(box(0.42, 0.05 + i * 0.02, 0.3, M(['#f2e6c8', '#ffd36a', '#f2e6c8', '#9fd0ff'][i])), -0.7 + i * 0.12, 1.06 + i * 0.05, -1.6));
  const file = box(0.5, 0.02, 0.36, M('#fff6dd')); file.position.set(0.3, 1.06, -1.5); g.add(file);
  chair(g, 0, -2.7, 0, '#2a2d35');
  for (let i = 0; i < 3; i++) g.add(sh(at(box(0.7, 1.5, 0.6, M('#8a96a2')), 3.6, 0.75, -3.6 + i * 0.75)));
  const blinds = texCanvas(64, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#ffe9b0' : '#c9a86a'; x.fillRect(0, i * 8, w, 8); } });
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.6), new THREE.MeshBasicMaterial({map: blinds})); bw.position.set(-2.0, 2.0, -4.38); g.add(bw);
  lampLight(g, 0, 3.0, -1.5, '#fff0d0', 16, 9);
  g.add(new THREE.HemisphereLight('#fff0dc', '#3a3430', 1.0));
  const k = new THREE.SpotLight('#ffe8c0', 45, 12, 0.9, 0.6, 1.2); k.position.set(-2, 3.2, 1.5); k.target.position.set(0, 1, -1.8); k.castShadow = true; g.add(k); g.add(k.target);
}
// ---- PRISON CELL
const CELL = newSet('cell');
{
  const g = CELL; floor(g, 10, 10, M('#6a7080'));
  g.add(sh(at(box(6, 3.4, 0.2, M('#8a9bb0')), 0, 1.7, -2.5))); for (const sx of [-1, 1]) g.add(sh(at(box(0.2, 3.4, 5, M('#8a9bb0')), sx * 3, 1.7, 0)));
  g.add(at(box(6, 0.2, 5, M('#5a6070')), 0, 3.4, 0));
  for (let x = -2.8; x <= 2.8; x += 0.4) g.add(sh(at(cyl(0.04, 0.04, 3.4, M('#3a4050')), x, 1.7, 2.4)));
  g.add(at(box(6, 0.12, 0.12, M('#3a4050')), 0, 3.0, 2.4)); g.add(at(box(6, 0.12, 0.12, M('#3a4050')), 0, 0.4, 2.4));
  g.add(sh(at(box(2.4, 0.12, 0.9, M('#c9a86a')), -1.5, 0.55, -1.9))); g.add(sh(at(box(2.4, 0.12, 0.9, M('#e9e2d0')), -1.5, 0.64, -1.9)));
  const hw = box(0.9, 0.5, 0.05, B('#9fd8ff')); hw.position.set(1.2, 2.7, -2.38); g.add(hw); for (let i = 0; i < 4; i++) g.add(at(box(0.04, 0.5, 0.06, M('#2a2d35')), 0.85 + i * 0.23, 2.7, -2.34));
  const beam = new THREE.SpotLight('#cfe8ff', 60, 10, 0.35, 0.6, 1.0); beam.position.set(1.2, 2.7, -2.3); beam.target.position.set(-0.5, 0, 0.5); beam.castShadow = true; g.add(beam); g.add(beam.target);
  g.add(new THREE.HemisphereLight('#c8d8ff', '#2a2f3a', 0.9)); lampLight(g, 0, 3.0, 1, '#e8f0ff', 10, 8);
}
function showSet(name) { for (const k in SETS) SETS[k].visible = k === name; }
const BGC = {ext: '#2a2a62', living: '#1a1410', dining: '#14201f', study: '#101828', upstairs: '#1a1410', office: '#20242a', cell: '#141820'};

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
const P = V;
const SH = {};
let ACTIVE = null;
const talk = (S, t, ...who) => S.lines.some(l => who.includes(l.spk) && t >= l.s && t <= l.e);
const curSpk = (S, t) => { const l = S.lines.find(l => t >= l.s - 0.15 && t <= l.e + 0.35); return l ? l.spk : null; };
const SPK = {C: ETHAN, V: VICTOR, D: DANIEL, S: SARAH, L: LAURA, MI: MICHAEL, O: OLIVIA};
const face = (fx, fz, tx, tz) => Math.atan2(tx - fx, tz - fz);
function headY(sp) { return (sp.sit ? (sp.sitH || 0.55) + 1.55 : 2.5) * (sp.P.opt.scale || 1); }
function conv2(S, t, d, a, b, wide) {
  const who = curSpk(S, t); const [A, Bb] = who && SPK[who] === b.P ? [b, a] : who && SPK[who] === a.P ? [a, b] : [null, null];
  if (!A) { camMove(wide[0], wide[1], wide[2], wide[3], ease(t / d), wide[4] || 40); return; }
  const dx = Bb.x - A.x, dz = Bb.z - A.z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
  const side = A === a ? 1 : -1, rx = -uz * side, rz = ux * side, drift = (t % 30) * 0.004;
  let vx = ux * 0.75 + rx * 0.66, vz = uz * 0.75 + rz * 0.66; const n = Math.hypot(vx, vz); vx /= n; vz /= n; const D = LAND ? 3.3 : 3.0;
  cam.position.set(A.x + vx * D, headY(A) + 0.15, A.z + vz * D + drift);
  cam.lookAt(A.x, headY(A) - 0.3, A.z); cam.fov = 40; cam.updateProjectionMatrix();
}
function actor(sp, t, S, extra = {}) { pose(sp.P, {t, x: sp.x, z: sp.z, ry: sp.ry, sit: sp.sit, sitH: sp.sitH, bob: true, blinks: [1.7, 4.3, 7.9, 11.2], talk: S.lines.some(l => SPK[l.spk] === sp.P && l.spk !== 'VR' && t >= l.s && t <= l.e), ...extra}); }
function closeOn(sp, t, side = 1, dist = 2.2, fov = 40) { const ry = sp.ry; const fx = Math.sin(ry), fz = Math.cos(ry); const rx = Math.cos(ry), rz = -Math.sin(ry); const y = headY(sp);
  cam.position.set(sp.x + fx * dist + rx * 0.7 * side, y + 0.1, sp.z + fz * dist + rz * 0.7 * side + (t % 30) * 0.004); cam.lookAt(sp.x, y - 0.25, sp.z); cam.fov = fov; cam.updateProjectionMatrix(); }
// standard positions of the group in the living room (facing the camera / fireplace behind)
const LINE6 = [[DANIEL, -2.6, -2.0], [SARAH, -1.5, -2.4], [LAURA, -0.4, -2.5], [MICHAEL, 0.7, -2.4], [OLIVIA, 1.8, -2.0]];

// --- EP1
SH.ext_snow = (t, d) => { showSet('ext'); SNOW.set(t, 0.25, 1.1); cabinLights(true); CEXT.head.intensity = 0;
  pose(FIGURE, {t, x: -2.6, z: -10.2, y: 5.2, ry: 0, sc: 0.5});
  camMove(P(-6, 2.4, 14), P(-3.5, 3.2, 6), P(0, 3.5, -14), P(-1, 4.2, -14), ease(t / d), 48); };
SH.car_arrive = (t, d, S) => { showSet('ext'); SNOW.set(t + 20, 0.3, 1.1); cabinLights(true); CEXT.head.intensity = t < 1.5 ? 40 : 0;
  const w = Math.min(1, Math.max(0, (t - 1.2) / (d * 0.85))); pose(ETHAN, {t: t * 1.1, x: lerp(4.2, 0.6, w), z: lerp(0.2, -9.2, w), ry: face(4.2, 0.2, 0.6, -9.2), walk: w > 0 && w < 1 ? 1 : 0});
  camMove(P(13, 3.2, 5), P(10.5, 3.0, 0), P(4.5, 1.6, -1), P(0.8, 2.0, -9), ease(t / d), 50); };
SH.letter = (t, d, S) => { showSet('living'); livLights(1);
  camMove(P(-1.0, 1.6, -1.6), P(-1.0, 1.5, -2.1), P(-1.0, 0.8, -4.2), P(-1.0, 0.8, -4.2), ease(t / d), 42);
  ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => note2d(tt - 0.1, 'There are things|we should have talked|about years ago.|It\'s time we|stopped pretending.|— V.'); };
SH.guests = (t, d, S) => { showSet('living'); livLights(1);
  const spots = [[DANIEL, -4.3, -0.9, true, 0.55], [SARAH, -4.3, 0.3, true, 0.55], [LAURA, 2.2, -1.8, true, 0.75], [MICHAEL, 3.3, 0.6, false], [OLIVIA, -0.2, -3.3, false]];
  spots.forEach(([p, x, z, sit, sh_], i) => pose(p, {t, x, z, ry: face(x, z, 0, 1.5), sit, sitH: sh_, bob: true, blinks: [1 + i, 4 + i]}));
  pose(VICTOR, {t, x: -1.0, z: 1.6, ry: Math.PI, bob: true});
  const l = S.lines[0], who = ['Daniel', 'Sarah', 'Laura', 'Michael', 'Olivia']; let k = -1; if (l) who.forEach((n, i) => { if (t >= l.s + (l.e - l.s) * l.text.indexOf(n) / l.text.length - 0.1) k = i; });
  const tgt = k >= 0 ? spots[k] : null;
  if (!tgt) camMove(P(1.2, 3.0, 4.4), P(0.6, 2.9, 4.0), P(-1, 1.4, -1), P(-1, 1.4, -1), ease(t / d), 52);
  else { const [p, x, z, sit, sh_] = tgt; const y = sit ? sh_ + 1.4 : 2.25; const ry = face(x, z, 0, 1.5); cam.position.set(x + Math.sin(ry) * 3.6, y + 0.25, z + Math.cos(ry) * 3.6); cam.lookAt(x, y, z); cam.fov = 44; cam.updateProjectionMatrix(); }
  ACTIVE.post = () => labels(S, t, [[0, 'Daniel', 'DANIEL BROOKS · LAWYER'], [0, 'Sarah', 'SARAH MITCHELL · DOCTOR'], [0, 'Laura', 'LAURA BENNETT · JOURNALIST'], [0, 'Michael', 'MICHAEL REED · EX-SOLDIER'], [0, 'Olivia', 'OLIVIA HALE · HIS WIFE']]); };
function dinnerSeats(t, S, extra = {}) {
  const seats = [[ETHAN, -1.4, 1.05, Math.PI], [DANIEL, 0, 1.05, Math.PI], [SARAH, 1.4, 1.05, Math.PI], [LAURA, -1.4, -1.05, 0], [MICHAEL, 0, -1.05, 0], [OLIVIA, 1.4, -1.05, 0]];
  seats.forEach(([p, x, z, ry], i) => { if (extra.skip && extra.skip.includes(p)) return; pose(p, {t, x, z, ry, sit: true, bob: true, blinks: [1.3 + i, 5 + i], talk: talk(S, t, Object.keys(SPK).find(k => SPK[k] === p)), worry: 0.3}); });
}
SH.dinner_toast = (t, d, S) => { showSet('dining'); DIN.env.visible = S.lines[1] ? t > S.lines[1].s : false;
  dinnerSeats(t, S); const glass = t < (S.lines[0] ? S.lines[0].e + 0.6 : 1);
  pose(VICTOR, {t, x: -3.0, z: 0, ry: Math.PI / 2, bob: true, talk: talk(S, t, 'V'), armR: glass ? 2.4 : 0, blinks: [2, 6]});
  const who = curSpk(S, t);
  if (who === 'V') { const k = S.lines.findIndex(l => t >= l.s - 0.15 && t <= l.e + 0.35); cam.position.set(-0.5, 2.6, 0.3 - (k % 2) * 0.6); cam.lookAt(-3.0, 2.1, 0); cam.fov = 40; cam.updateProjectionMatrix(); }
  else if (who === 'D') { cam.position.set(-0.9, 2.3, -1.9); cam.lookAt(0, 1.85, 1.05); cam.fov = 40; cam.updateProjectionMatrix(); }
  else camMove(P(3.6, 3.0, 3.4), P(3.2, 2.9, 3.0), P(-1, 1.3, 0), P(-1, 1.3, 0), ease(t / d), 46); };
SH.olivia_leaves = (t, d, S) => { showSet('dining'); DIN.env.visible = true;
  const l0 = S.lines[0], l1 = S.lines[1]; const walk = l0 ? Math.min(1, Math.max(0, (t - l0.e) / 2.2)) : 0;
  dinnerSeats(t, S, {skip: [OLIVIA]});
  pose(OLIVIA, {t: t * 1.1, x: lerp(1.4, 5.5, walk), z: lerp(-1.05, -2.2, walk), ry: walk > 0 ? face(1.4, -1.05, 5.5, -2.2) : 0, sit: walk === 0 && (!l0 || t < l0.s - 0.4) ? true : false, walk: walk > 0 && walk < 1 ? 1 : 0, talk: talk(S, t, 'O'), worry: 0.8, vis: walk < 1});
  pose(VICTOR, {t, x: -3.0, z: 0, ry: Math.PI / 2 + (walk > 0 ? 0.5 : 0), bob: true, talk: talk(S, t, 'V'), worry: 0.2});
  if (l1 && t > l1.s - 0.3) { cam.position.set(-0.5, 2.6, -0.2); cam.lookAt(-3.0, 2.1, 0); cam.fov = 40; cam.updateProjectionMatrix(); }
  else { cam.position.set(-1.6, 2.2, 0.4); cam.lookAt(lerp(1.4, 4.0, walk), 1.9, -1.2); cam.fov = 42; cam.updateProjectionMatrix(); } };
SH.storm = (t, d, S) => { showSet('ext'); SNOW.set(t + 40, 1.6, 2.2); CEXT.head.intensity = 0;
  const l1 = S.lines[1]; const off = l1 && t > l1.s + (l1.e - l1.s) * 0.98 ? 1 : 0; cabinLights(!off || (Math.sin(t * 40) > 0.6 && t < l1.e + 0.6));
  if (off && t > l1.e + 0.6) cabinLights(false);
  camMove(P(-9, 1.8, 6), P(-6.5, 2.4, 2), P(0, 3, -14), P(0, 3.4, -14), ease(t / d), 46); };
SH.study_body = (t, d, S) => { showSet('study'); STU.mon.visible = true; STU.scr.visible = true; STU.scr.material.color.set('#7fd0ff');
  pose(VICTOR, {t, x: 1.6, z: -0.6, ry: Math.PI / 2 + 0.3, lying: true, floorLie: true, closed: true});
  const l0 = S.lines[0]; const kneel = l0 && t > l0.s + (l0.e - l0.s) * 0.55;
  pose(SARAH, {t, x: 2.6, z: 0.4, ry: face(2.6, 0.4, 1.6, -0.6), hp: 0.55, worry: 0.8, hy: kneel ? Math.sin(t * 3) * 0.25 : 0});
  pose(ETHAN, {t, x: -0.4, z: 1.2, ry: face(-0.4, 1.2, 1.6, -0.6), worry: 0.6, hp: 0.25});
  [[DANIEL, -2.0, 2.6], [LAURA, -1.0, 3.0], [MICHAEL, -2.9, 3.2], [OLIVIA, -2.4, 1.6]].forEach(([p, x, z], i) => pose(p, {t, x, z, ry: face(x, z, 1.6, -0.6), worry: 0.9, bob: true, blinks: [1 + i, 3 + i]}));
  const l1 = S.lines[1];
  if (l1 && t > l1.s - 0.2) { camMove(P(0.2, 2.2, 0.2), P(0.6, 2.2, -0.6), P(0.6, 1.4, -2.6), P(2.4, 2.1, -4.3), ease((t - l1.s) / (d - l1.s)), 44); }
  else camMove(P(4.0, 3.2, 3.6), P(3.6, 2.9, 3.0), P(1.6, 0.4, -0.6), P(1.8, 0.6, -0.6), ease(t / d), 46);
  if (l1 && t > l1.s - 0.2) { DIN.env.visible = false; } };
function sixLiving(t, S, extra = {}) { LINE6.forEach(([p, x, z], i) => pose(p, {t, x, z, ry: face(x, z, -0.2, 1.8), bob: true, worry: 0.6, blinks: [1.2 + i, 4 + i], talk: talk(S, t, Object.keys(SPK).find(k => SPK[k] === p)), ...(extra[i] || {})})); }
SH.lineup_six = (t, d, S) => { showSet('living'); livLights(1); sixLiving(t, S);
  const e = {P: ETHAN, x: 1.6, z: 1.2, ry: face(1.6, 1.2, -0.4, -2.2)};
  pose(ETHAN, {t, x: e.x, z: e.z, ry: e.ry, bob: true, talk: talk(S, t, 'C'), worry: 0.4});
  pose(FIGURE, {t, x: 5.1, z: -3.0, y: 4.4, ry: -0.6, vis: true});
  if (talk(S, t, 'C') || (S.lines.length === 1 && t > S.lines[0].s - 0.3)) closeOn(e, t, 1, 3.0, 40);
  else camMove(P(-2.8, 2.9, 3.6), P(-2.4, 2.8, 3.2), P(-0.2, 1.9, -2.0), P(-0.2, 1.9, -2.0), ease(t / d), 50);
  if (S.lines.length > 1) ACTIVE.post = () => labels(S, t, [[1, 'Daniel', 'DANIEL · KITCHEN'], [1, 'Sarah', 'SARAH · UPSTAIRS'], [1, 'Laura', 'LAURA · BATHROOM'], [1, 'Michael', 'MICHAEL · GENERATOR'], [1, 'Olivia', 'OLIVIA · BEDROOM']]); };
SH.endcard = (t, d, S) => { showSet('living'); livLights(0.65);
  pose(FIGURE, {t, x: 5.1, z: -2.6 + ease(t / d) * 0.6, y: 4.2, ry: -0.9});
  camMove(P(-2.5, 2.0, 3.8), P(-2.2, 2.1, 3.0), P(4.5, 4.4, -2.6), P(4.6, 4.6, -2.6), ease(t / d), 44);
  ACTIVE.draw2d = (tt, dd, SS) => {
    dim(0.4); const parts = SS.card.split('|'); const a = ease(tt / 0.5);
    const u = LAND ? 0.9 : 1, cy = LAND ? H * 0.40 : 860;
    o.save(); o.globalAlpha = a; o.textAlign = 'center';
    o.font = `800 ${96 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(120,200,255,0.7)'; o.shadowBlur = 40; o.fillText(parts[0], W / 2, cy); o.shadowBlur = 0;
    o.font = `700 ${70 * u}px Poppins`; o.fillStyle = '#7fd8ff'; if (parts[1]) o.fillText(parts[1], W / 2, cy + 120 * u);
    o.font = `600 ${54 * u}px Poppins`; o.fillStyle = '#ffd23f'; if (parts[2]) o.fillText(parts[2], W / 2, cy + 220 * u);
    o.font = `500 ${40 * u}px Poppins`; o.fillStyle = 'rgba(235,240,255,0.85)'; o.fillText('SOMEONE WAS THERE', W / 2, LAND ? H * 0.86 : 1300);
    o.restore(); }; };
// --- EP2
SH.int_daniel = (t, d, S) => { showSet('dining'); DIN.env.visible = false;
  const dn = {P: DANIEL, x: 0, z: -1.05, ry: 0, sit: true}, c = {P: ETHAN, x: 0, z: 1.05, ry: Math.PI, sit: true};
  actor(dn, t, S, {worry: 0.3}); actor(c, t, S, {worry: 0.3});
  conv2(S, t, d, c, dn, [P(3.0, 2.6, 2.6), P(2.6, 2.5, 2.2), P(0, 1.6, 0), P(0, 1.6, 0), 42]); };
SH.int_sarah = (t, d, S) => { showSet('living'); livLights(0.9);
  const s = {P: SARAH, x: -5.0, z: -1.6, ry: Math.PI / 2 - 0.3}, c = {P: ETHAN, x: -2.8, z: -0.6, ry: face(-2.8, -0.6, -5.0, -1.6)};
  actor(s, t, S, {worry: 0.9, hp: 0.15}); actor(c, t, S, {worry: 0.3});
  conv2(S, t, d, c, s, [P(-1.0, 2.5, 2.2), P(-1.3, 2.4, 1.8), P(-4, 1.8, -1.2), P(-4, 1.8, -1.2), 44]); };
SH.int_laura = (t, d, S) => { showSet('upstairs');
  const l = {P: LAURA, x: 0, z: -1.0, ry: face(0, -1.0, 0.6, 2.2)}, c = {P: ETHAN, x: 0.6, z: 2.2, ry: face(0.6, 2.2, 0, -1.0)};
  actor(l, t, S, {worry: 1}); actor(c, t, S, {worry: 0.4});
  const l1 = S.lines[1]; const who = curSpk(S, t);
  if (l1 && t > l1.s + 0.3) camMove(P(-0.9, 2.5, 1.8), P(-0.6, 2.4, 1.4), P(0, 2.15, -1.0), P(0, 1.4, -9), ease((t - l1.s - 0.3) / (l1.e - l1.s + 0.8)), 42);
  else if (who === 'L') { cam.position.set(-0.9, 2.5, 1.8); cam.lookAt(0, 2.15, -1.0); cam.fov = 40; cam.updateProjectionMatrix(); }
  else if (who === 'C') { cam.position.set(0.9, 2.5, 0.0); cam.lookAt(0.6, 2.15, 2.2); cam.fov = 40; cam.updateProjectionMatrix(); }
  else camMove(P(1.3, 2.7, 5.4), P(1.1, 2.6, 4.8), P(0, 1.8, -1), P(0, 1.8, -1), ease(t / d), 44); };
SH.int_olivia = (t, d, S) => { showSet('living'); livLights(0.8); LIV.fire.intensity = 18 + Math.sin(t * 13) * 3;
  const ol = {P: OLIVIA, x: -1.0, z: -2.6, ry: Math.PI + 0.15, sit: false}, c = {P: ETHAN, x: 0.8, z: -0.8, ry: face(0.8, -0.8, -1.0, -2.6)};
  const turned = S.lines[0] && t > S.lines[0].s - 0.2; ol.ry = turned ? face(-1.0, -2.6, 0.8, -0.8) : Math.PI + 0.15;
  actor(ol, t, S, {worry: 0.9}); actor(c, t, S, {worry: 0.5});
  if (!turned) camMove(P(-2.4, 2.2, -0.6), P(-2.2, 2.1, -1.0), P(-1.0, 1.8, -3.8), P(-1.0, 1.8, -3.8), ease(t / d), 42);
  else conv2(S, t, d, c, ol, [P(1.8, 2.4, 1.6), P(1.6, 2.3, 1.2), P(-0.2, 1.8, -1.6), P(-0.2, 1.8, -1.6), 44]); };
SH.recorder = (t, d, S) => { showSet('study'); STU.mon.visible = true; STU.scr.visible = true; STU.led.material.color.set(Math.floor(t * 2) % 2 ? '#ff2a2a' : '#5a1010');
  pose(ETHAN, {t, x: 0.7, z: -1.3, ry: Math.PI, armR: 1.1, worry: 0.6, hp: 0.4});
  camMove(P(1.9, 1.7, -1.0), P(1.6, 1.55, -1.4), P(0.7, 1.15, -2.35), P(0.7, 1.15, -2.35), ease(t / d), 38);
  const l1 = S.lines[1]; if (l1 && t > l1.s - 0.6) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => rec2d(tt, 'RECORDER · FILE 01', talk(SS, tt, 'VR')); } };
SH.photo_blackwood = (t, d, S) => { showSet('living'); livLights(0.9);
  pose(ETHAN, {t, x: 0.4, z: 0.6, ry: Math.PI - 0.2, armR: 1.2, worry: 0.6, hp: 0.35});
  camMove(P(1.4, 2.4, 2.6), P(1.2, 2.3, 2.2), P(0.2, 1.7, 0), P(0.2, 1.7, 0), ease(t / d), 42);
  if (t > 0.8) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - 0.8, dd, S, dd - 2.6, () => { const xs = [-280, -168, -56, 56, 168, 280]; const F = [['#8a1f2b', '#c4c4c4'], ['#55606f', '#1a1414'], ['#1fa3a0', '#1a1418', '#f3d0b0', true], ['#e8a33d', '#f0c860', '#f6d6bb', true], ['#556b2f', '#2a2018', '#c98e66'], ['#f2f2f2', '#8a5a2b', '#f6d6bb', true]];
      F.forEach((f, i) => figure2d(xs[i], -30, 0.62, ...f)); o.strokeStyle = '#e0303a'; o.lineWidth = 6; o.beginPath(); o.arc(280, -60, 95, 0, 7); o.stroke(); }, 'BLACKWOOD|TEN YEARS AGO'); } };
SH.olivia_sister = (t, d, S) => { showSet('living'); livLights(0.75); LIV.fire.intensity = 18 + Math.sin(t * 13) * 3;
  const ol = {P: OLIVIA, x: -1.4, z: -2.2, ry: face(-1.4, -2.2, 0.6, 0.4)}, c = {P: ETHAN, x: 0.6, z: 0.4, ry: face(0.6, 0.4, -1.4, -2.2)};
  actor(ol, t, S, {worry: 1, hp: 0.1}); actor(c, t, S, {worry: 0.7});
  closeOn(ol, t, -1, 3.1, 40);
  const l1 = S.lines[1]; if (l1 && t > l1.e + 0.2) { camMove(P(-0.6, 2.3, -0.6), P(-0.8, 2.3, -1.0), P(-1.4, 2.2, -2.2), P(-1.4, 2.2, -2.2), ease((t - l1.e) / 1.2), lerp(40, 32, ease((t - l1.e) / 1.2))); } };
// --- EP3
SH.storage = (t, d, S) => { showSet('upstairs'); UPS.bL.intensity = 22 + Math.sin(t * 7) * 2;
  pose(ETHAN, {t, x: 0.3, z: -9.6, ry: Math.PI, armR: 1.2, worry: 0.6, hp: 0.3});
  [[DANIEL, -1.4, -7.4], [SARAH, -0.4, -7.0], [LAURA, 0.9, -7.2], [MICHAEL, 1.9, -7.6], [OLIVIA, -1.9, -8.4]].forEach(([p, x, z], i) => pose(p, {t, x, z, ry: face(x, z, 0.3, -9.6), bob: true, worry: 0.7, blinks: [1 + i, 4 + i]}));
  camMove(P(2.6, 2.7, -11.2), P(2.2, 2.6, -11.0), P(0.3, 1.8, -8.6), P(0.3, 1.8, -8.6), ease(t / d), 50);
  const l1 = S.lines[1]; if (l1 && t > l1.s - 0.3) { const t0 = l1.s - 0.3; ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => doc2d(tt - t0, (tt - (l1.s + (l1.e - l1.s) * 0.72)) / 0.4); } };
SH.memory = (t, d, S) => { showSet('office'); ACTIVE.filter = 'sepia(0.7) saturate(1.3) contrast(1.05)';
  pose(ETHAN_Y, {t, x: 0, z: -2.7, ry: 0, sit: true, sitH: 0.55, armR: t > d * 0.55 ? 0.9 : 0.5, worry: 0.3, hp: 0.35});
  camMove(P(2.2, 2.5, 1.4), P(1.8, 2.4, 0.8), P(0, 1.8, -2.4), P(0.2, 1.3, -1.7), ease(t / d), 42);
  ACTIVE.post = (tt) => { o.save(); o.font = `700 ${LAND ? 40 : 46}px Poppins`; o.fillStyle = 'rgba(255,240,210,0.9)'; o.textAlign = 'left'; o.fillText('TEN YEARS AGO', LAND ? 70 : 60, LAND ? 90 : 230); o.restore(); stamp2d(tt - d * 0.62); }; };
SH.video_victor = (t, d, S) => { showSet('study'); STU.scr.material.color.set('#1a2030');
  pose(VICTOR, {t, x: 0, z: -3.4, ry: 0, sit: true, sitH: 0.55, talk: talk(S, t, 'VR'), worry: 0.3, blinks: [2, 5.5]});
  STU.mon.visible = false; STU.scr.visible = false;
  cam.position.set(0, 2.25, -0.4 + Math.sin(t) * 0.01); cam.lookAt(0, 1.85, -3.4); cam.fov = 40; cam.updateProjectionMatrix(); ACTIVE.filter = 'saturate(0.8) contrast(1.1)';
  ACTIVE.post = (tt) => videoFrame(tt); };
SH.suspect = (t, d, S) => { showSet('living'); livLights(0.9);
  const l1 = S.lines[1]; const step = l1 ? ease((t - l1.s + 0.6) / 0.8) : 0;
  LINE6.forEach(([p, x, z], i) => { const isS = p === SARAH; pose(p, {t, x, z: isS ? lerp(z, -1.2, step) : z, ry: face(x, z, -0.2, 1.8), bob: true, worry: isS ? 0.5 : 0.8, blinks: [1.2 + i, 4 + i], talk: talk(S, t, Object.keys(SPK).find(k => SPK[k] === p))}); });
  pose(ETHAN, {t, x: 0.9, z: 2.0, ry: face(0.9, 2.0, -0.4, -2.2), bob: true, worry: 0.9});
  const who = curSpk(S, t);
  if (who === 'S') { cam.position.set(-0.6, 2.5, 1.4); cam.lookAt(-1.5, 2.15, -1.2); cam.fov = 40; cam.updateProjectionMatrix(); }
  else if (who === 'O') { cam.position.set(0.9, 2.35, 0.2); cam.lookAt(1.8, 2.2, -2.0); cam.fov = 38; cam.updateProjectionMatrix(); }
  else camMove(P(-0.2, 2.4, 0.2), P(-0.2, 2.3, 0.6), P(-0.4, 2.1, -2.2), P(-0.4, 2.0, -2.2), ease(t / d), 54); };
SH.sleeve = (t, d, S) => { showSet('living'); livLights(0.85); BLOOD.visible = true;
  const l1 = S.lines[1]; const look = l1 && t > l1.s - 0.6; const ery = Math.PI + 0.3;
  pose(SARAH, {t, x: look ? -2.2 : -0.9, z: 0.2, ry: face(-0.9, 0.2, -0.2, 1.8), talk: talk(S, t, 'S'), worry: 0.3, bob: true});
  pose(ETHAN, {t, x: -0.2, z: 1.8, ry: ery, armR: look ? 1.6 : 0, hp: look ? 0.5 : 0, worry: 1, bob: true});
  if (!look) { cam.position.set(0.4, 2.45, -1.0); cam.lookAt(-0.9, 2.15, 0.2); cam.fov = 40; cam.updateProjectionMatrix(); return; }
  const k = ease((t - l1.s + 0.6) / 1.4);
  camMove(P(0.2, 3.0, -1.6), P(0.0, 2.8, -0.9), P(-0.75, 2.0, 1.0), P(-0.8, 2.0, 1.0), k, 40); };
SH.victor_alive = (t, d, S) => { showSet('living'); BLOOD.visible = true; const l0 = S.lines[0], l1 = S.lines[1];
  const open = l0 ? ease((t - l0.s - 0.3) / 1.0) : 0; LIV.udoor.rotation.y = -open * 1.3; LIV.udoor.position.x = 4.9 - open * 0.3; LIV.udoor.position.z = -4.86 + open * 0.4;
  livLights(t > (l1 ? l1.e + 0.6 : d) ? (Math.sin(t * 30) > 0 ? 0.25 : 0.6) : 0.7);
  const wk = l0 ? Math.min(1, Math.max(0, (t - l0.s - 1.0) / 2.0)) : 0; pose(VICTOR, {t: t * 1.1, x: lerp(4.9, 3.0, wk), z: lerp(-5.4, -3.0, wk), ry: face(4.9, -5.4, -0.2, 1.8), walk: wk > 0 && wk < 1 ? 1 : 0, smile: true, talk: talk(S, t, 'V'), vis: open > 0.1});
  pose(ETHAN, {t, x: -0.2, z: 1.8, ry: face(-0.2, 1.8, 3.0, -3.0), worry: 1, bob: true});
  if (l1 && t > l1.s - 0.4 && t < l1.e + 0.6) { cam.position.set(1.0, 2.5, -0.5); cam.lookAt(3.0, 2.15, -3.0); cam.fov = 38; cam.updateProjectionMatrix(); }
  else camMove(P(-1.2, 2.3, 3.8), P(-0.8, 2.3, 3.2), P(3.6, 1.8, -4), P(3.0, 2.0, -3.0), ease(t / d), 44); };
SH.prison_photo = (t, d, S) => { showSet('cell');
  pose(ETHAN_P, {t, x: -1.5, z: -1.6, ry: 0.1, sit: true, sitH: 0.62, armR: 1.0, hp: 0.45, worry: 0.9});
  camMove(P(1.4, 2.0, 1.8), P(1.0, 1.9, 1.2), P(-1.5, 1.6, -1.6), P(-1.5, 1.4, -1.6), ease(t / d), 44);
  const l1 = S.lines[1]; if (l1 && t > l1.s - 0.2) { const t0 = l1.s - 0.2; const l2 = S.lines[2]; ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - t0, dd, S, l2 ? l2.s - t0 - 0.4 : null,
    () => { figure2d(0, -95, 0.72, '#0c0a10', '#0c0a10', '#0c0a10', false, true); const xs = [-285, -190, -95, 0, 95, 190, 285];
      const F = [['#8a1f2b', '#c4c4c4'], ['#55606f', '#1a1414'], ['#1fa3a0', '#1a1418', '#f3d0b0', true], ['#2f5f9f', '#4a3020', '#e2b48c'], ['#e8a33d', '#f0c860', '#f6d6bb', true], ['#556b2f', '#2a2018', '#c98e66'], ['#c0394b', '#8a3b22', '#f3d3b8', true]];
      F.forEach((f, i) => figure2d(xs[i], i === 3 ? 10 : -20, 0.52, ...f)); },
    'You were never|the seventh guest.'); } };

function RESET() { BLOOD.visible = false; LIV.udoor.rotation.y = 0; LIV.udoor.position.set(4.9, 1.15, -4.86); SNOW.pts.visible = true;
  if (typeof extMorning === 'function') extMorning(false); if (typeof BG_OVR !== 'undefined') BG_OVR = null;
  CEXT.car.position.set(5.5, 0, -2); CEXT.car.rotation.y = 0.15; CEXT.head.intensity = 0; STU.mon.visible = true; STU.scr.visible = true; DIN.env.visible = true; LIV.fire.intensity = 18; }

window.setBlood = v => { BLOOD.visible = v; };
