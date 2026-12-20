
// ================= THE KILLER CALLED ME YESTERDAY: people =================
const CARTER = person({top: '#e9e2d0', coat: '#c9a066', pants: '#3a3a44', hat: '#5a3e2b', tie: '#8a1f2b', hair: 'short', hairColor: '#3a2a1e', skin: '#e2b48c'});
const CARTER_P = person({top: '#ef7a2c', pants: '#ef7a2c', hair: 'short', hairColor: '#3a2a1e', skin: '#e2b48c'});
const EMILY = person({top: '#2f6fb0', pants: '#22283a', hair: 'long', hairColor: '#2a1a14', skin: '#f0cfae'});
const DAVID = person({top: '#5a9a5a', pants: '#3a3a55', glasses: true, hair: 'short', hairColor: '#6a4a2a', skin: '#f0c9a8'});
const ANNA = person({top: '#e06a8a', skirt: '#e06a8a', hair: 'long', hairColor: '#e8c35a', skin: '#f6d6bb'});
const PETER = person({top: '#4a4a5a', pants: '#2a2a35', tie: '#c0392b', hair: 'short', hairColor: '#1a1414', skin: '#d9a57f'});
const SULLIVAN = person({top: '#1f3a6a', pants: '#1a2440', tie: '#d4af37', hair: 'short', hairColor: '#cfcfcf', skin: '#f0c9a8', scale: 1.04});
const RECEPT = person({top: '#e8a33d', pants: '#3a3a55', hair: 'long', hairColor: '#5a2a1a', skin: '#c98e66'});
const MICHAEL = person({top: '#556b2f', pants: '#2e3324', hair: 'short', hairColor: '#4a3020', skin: '#e8c09a'});
const CLAIRE = person({top: '#2fb3c0', skirt: '#2fb3c0', hair: 'long', hairColor: '#7a4a2a', skin: '#f3d3b8'});
const FIGURE = person({top: '#141218', pants: '#141218', skin: '#141218', hood: true, faceless: true, shoe: '#0c0b0f', shadow: false});
const PEOPLE = [CARTER, CARTER_P, EMILY, DAVID, ANNA, PETER, SULLIVAN, RECEPT, MICHAEL, CLAIRE, FIGURE];
const CHARMAP = {CARTER, EMILY, DAVID, ANNA, PETER, SULLIVAN, MICHAEL, CLAIRE, FIGURE, CARTER_P};
const glowW = new THREE.PointLight('#a9c4ff', 0, 3.5, 2); scene.add(glowW);
const paint = c => texCanvas(128, 128, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 8; i++) x.fillRect(0, i * 16, w, 2); }, [3, 2]);
const tiles = (a, b) => texCanvas(128, 128, (x, w, h) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? a : b; x.fillRect(i * 32, j * 32, 32, 32); } }, [6, 6]);
const skyWin = (top, bot, city) => texCanvas(128, 128, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(1, bot); x.fillStyle = gr; x.fillRect(0, 0, w, h);
  if (city) { x.fillStyle = 'rgba(20,24,50,0.85)'; for (let i = 0; i < 8; i++) { const bh = 30 + (i * 37) % 50; x.fillRect(i * 16, h - bh, 14, bh); x.fillStyle = '#ffd38a'; for (let k = 0; k < 4; k++) x.fillRect(i * 16 + 3, h - bh + 6 + k * 10, 3, 3); x.fillStyle = 'rgba(20,24,50,0.85)'; } }
  x.fillStyle = '#3a2a22'; x.fillRect(w / 2 - 3, 0, 6, h); x.fillRect(0, h / 2 - 3, w, 6); });
function win(g, x, y, z, ry, tex, w = 1.6, h = 1.5) { const fr = box(w + 0.18, h + 0.18, 0.1, M('#f4f0e8')); fr.position.set(x, y, z); fr.rotation.y = ry; g.add(fr); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: tex})); p.position.set(x, y, z); p.rotation.y = ry; p.translateZ(0.06); g.add(p); }
function phoneObj(col = '#1a1a22') { const g = new THREE.Group(); g.add(at(box(0.16, 0.02, 0.3, M(col)), 0, 0, 0)); const s = box(0.14, 0.005, 0.26, B('#1a2a4a')); s.position.y = 0.013; g.add(s); g.scr = s; return g; }
function desk(g, x, z, ry, col = '#8a5a3a', mon = true) { const d = new THREE.Group(); d.add(sh(at(box(2.0, 0.1, 1.0, M(col)), 0, 1.0, 0))); for (const sx of [-0.9, 0.9]) d.add(sh(at(box(0.08, 1.0, 0.9, M('#4a4a55')), sx, 0.5, 0)));
  if (mon) { d.add(at(box(0.8, 0.5, 0.05, M('#1a1a1f')), -0.3, 1.45, -0.35)); const sc = box(0.74, 0.44, 0.02, B('#7fd0ff')); sc.position.set(-0.3, 1.45, -0.32); d.add(sc); d.scr = sc; }
  const dr = box(0.6, 0.25, 0.85, M('#6a6a78')); dr.position.set(0.6, 0.35, 0); d.add(dr); d.drawer = dr;
  d.position.set(x, 0, z); d.rotation.y = ry; g.add(d); return d; }
function sofa(g, x, z, ry, col) { const s = new THREE.Group(); s.add(sh(at(box(2.6, 0.45, 1.0, M(col)), 0, 0.42, 0))); s.add(sh(at(box(2.6, 0.85, 0.28, M(col)), 0, 0.9, -0.45))); for (const sx of [-1.3, 1.3]) s.add(sh(at(box(0.28, 0.7, 1.0, M(col)), sx, 0.6, 0))); s.position.set(x, 0, z); s.rotation.y = ry; g.add(s); return s; }
function plant(g, x, z) { g.add(sh(at(cyl(0.25, 0.2, 0.5, M('#d9573e')), x, 0.25, z))); for (let i = 0; i < 5; i++) { const l = sph(0.28, M(['#2aa36a', '#23905f', '#3dbb7a'][i % 3])); l.scale.set(0.7, 1.4, 0.7); l.position.set(x + Math.cos(i * 1.3) * 0.2, 0.9 + (i % 2) * 0.25, z + Math.sin(i * 1.3) * 0.2); g.add(l); } }
function keyLight(g, p, t, inten = 55) { const k = new THREE.SpotLight('#fff1d6', inten, 16, 0.9, 0.6, 1.2); k.position.set(...p); k.target.position.set(...t); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); g.add(k); g.add(k.target); return k; }

// ---- DAVID'S HOUSE (living room + kitchen corner + phone table)
const HOUSE = newSet('house');
{ const g = HOUSE; room(g, 12, 10, 3.6, new THREE.MeshLambertMaterial({map: paint('#7fb38a')}), new THREE.MeshLambertMaterial({map: planks}), '#f4f0e8');
  rug(g, -0.8, -0.8, 4.4, 3.0, ['#f0b43c', '#1f7a8c', '#f6ecd8']);
  sofa(g, -0.8, -3.0, 0, '#c0394b'); g.add(sh(at(box(1.6, 0.4, 0.8, M('#6b3a22')), -0.8, 0.2, -1.2)));
  const ktop = M('#f4f0e8'); g.add(sh(at(box(3.4, 0.95, 0.7, M('#2f6f8a')), 4.0, 0.48, -4.5))); g.add(at(box(3.5, 0.06, 0.75, ktop), 4.0, 0.98, -4.5));
  g.add(sh(at(box(0.9, 2.2, 0.8, M('#e8eef4')), 5.3, 1.1, -2.6)));
  for (let i = 0; i < 3; i++) g.add(at(box(0.9, 0.7, 0.35, M('#2f6f8a')), 3.0 + i, 2.3, -4.75));
  g.add(sh(at(cyl(0.5, 0.5, 0.06, M('#8a5a3a'), 24), 3.4, 0.9, 1.6))); g.add(at(cyl(0.06, 0.08, 0.9, M('#4a2c18')), 3.4, 0.45, 1.6));
  const ph = new THREE.Group(); ph.add(at(box(0.36, 0.1, 0.26, M('#c0392b')), 0, 0, 0)); ph.add(at(box(0.36, 0.08, 0.1, M('#a02a20')), 0, 0.09, 0)); ph.position.set(3.4, 0.98, 1.6); g.add(ph); HOUSE.phone = ph;
  win(g, -3.2, 2.0, -4.88, 0, skyWin('#7ec8ff', '#d8f0ff', true)); win(g, -5.88, 2.0, 0.5, Math.PI / 2, skyWin('#7ec8ff', '#d8f0ff', true));
  painting(g, 0.6, 2.4, -4.88, 0, 1.6, 1.0, ['#ffd23f', '#ff7a5a', '#5a8aff']); plant(g, -4.8, -4.0); plant(g, 1.6, -4.1);
  HOUSE.lamp = lampLight(g, -3.6, 2.0, -3.0, '#ffd29a', 10, 7); g.add(at(cyl(0.25, 0.3, 0.4, B('#ffe0a8')), -3.6, 1.9, -3.6)); g.add(at(cyl(0.03, 0.03, 1.7, M('#333')), -3.6, 0.85, -3.6));
  HOUSE.hemi = new THREE.HemisphereLight('#fff4e0', '#3a3024', 1.0); g.add(HOUSE.hemi); HOUSE.key = keyLight(g, [1.5, 3.4, 3], [-0.5, 0.5, -2]);
}
function houseLights(k) { HOUSE.hemi.intensity = 1.0 * k; HOUSE.key.intensity = 55 * k; HOUSE.lamp.intensity = 10 * Math.max(k, 0.6); }
// ---- APARTMENT 14
const APT = newSet('apt');
{ const g = APT; room(g, 9, 9, 3.3, new THREE.MeshLambertMaterial({map: paint('#b9a6e0')}), new THREE.MeshLambertMaterial({map: tiles('#e8d8c0', '#d4c0a0')}), '#f4f0e8');
  g.add(sh(at(box(1.6, 0.08, 1.0, M('#d9a066')), 1.6, 0.95, -1.8))); for (const [a, b] of [[-0.7, -0.4], [0.7, -0.4], [-0.7, 0.4], [0.7, 0.4]]) g.add(at(box(0.07, 0.95, 0.07, M('#8a5a3a')), 1.6 + a, 0.47, -1.8 + b));
  chair(g, 1.0, -1.0, Math.PI + 0.5, '#2f6f8a'); chair(g, 2.4, -2.6, 0.3, '#2f6f8a');
  const ph = phoneObj(); ph.position.set(1.8, 1.0, -1.7); ph.rotation.y = 0.3; g.add(ph); APT.phone = ph;
  g.add(sh(at(box(2.6, 0.95, 0.6, M('#e8eef4')), -2.6, 0.48, -4.1))); g.add(at(box(2.7, 0.06, 0.65, M('#5a5a66')), -2.6, 0.98, -4.1));
  sofa(g, -3.2, 1.2, Math.PI / 2, '#e8a33d');
  win(g, 1.6, 2.0, -4.38, 0, skyWin('#ffb38a', '#ffe8c0', true), 1.8, 1.4);
  const door = box(1.1, 2.3, 0.08, M('#7a3a22')); door.position.set(-0.5, 1.15, 4.38); g.add(door);
  painting(g, -4.38, 2.1, -1.0, Math.PI / 2, 1.2, 0.9, ['#5ad8c0', '#5a8aff', '#ff5a8a']);
  g.add(new THREE.HemisphereLight('#fff0dc', '#2a2430', 1.0)); keyLight(g, [1.0, 3.2, 2.6], [0.4, 0, -1.0]); lampLight(g, 1.6, 2.6, -1.8, '#ffe2b0', 10, 6);
}
// ---- APARTMENT EXTERIOR (street, morning)
const APTX = newSet('aptx');
{ const g = APTX; floor(g, 200, 200, M('#8a8f9a')); const sw = new THREE.Mesh(new THREE.PlaneGeometry(40, 4), M('#c9ccd4')); sw.rotation.x = -Math.PI / 2; sw.position.set(0, 0.02, -6); g.add(sw);
  const bld = new THREE.Group(); const brick = texCanvas(128, 128, (x, w, h) => { x.fillStyle = '#b5523b'; x.fillRect(0, 0, w, h); x.fillStyle = '#9a4230'; for (let j = 0; j < 16; j++) for (let i = 0; i < 8; i++) x.fillRect(i * 16 + (j % 2) * 8, j * 8, 14, 1); }, [4, 3]);
  bld.add(sh(at(box(14, 9, 6, new THREE.MeshLambertMaterial({map: brick})), 0, 4.5, 0)));
  for (let fl = 0; fl < 3; fl++) for (let i = -2; i <= 2; i++) { if (fl === 0 && i === 0) continue; bld.add(at(box(1.3, 1.4, 0.1, B(fl === 1 && i === 1 ? '#ffe9a8' : '#9fd0ff')), i * 2.6, 1.8 + fl * 2.8, 3.02)); }
  bld.add(at(box(1.6, 2.6, 0.1, M('#2f4f7f')), 0, 1.3, 3.03)); bld.add(at(box(2.4, 0.2, 1.2, M('#2f4f7f')), 0, 2.9, 3.5));
  const sign = texCanvas(64, 32, (x) => { x.fillStyle = '#f4f0e8'; x.fillRect(0, 0, 64, 32); x.fillStyle = '#1a1a2a'; x.font = 'bold 26px sans-serif'; x.textAlign = 'center'; x.fillText('14', 32, 26); });
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.3), new THREE.MeshBasicMaterial({map: sign})); sg.position.set(1.2, 2.3, 3.06); bld.add(sg);
  bld.position.set(0, 0, -11); g.add(bld);
  for (const x of [-9, 9]) { g.add(at(cyl(0.2, 0.25, 2.4, M('#5a3a22')), x, 1.2, -6)); g.add(sh(at(sph(1.4, M('#3dbb7a')), x, 3.2, -6))); }
  const pc = new THREE.Group(); pc.add(sh(at(box(1.9, 0.6, 4.2, M('#f4f4f8')), 0, 0.65, 0))); pc.add(sh(at(box(1.7, 0.6, 2.2, M('#1a2a5a')), 0, 1.25, -0.2))); pc.add(at(box(1.72, 0.45, 2.0, B('#1a2238')), 0, 1.27, -0.2));
  const lr = box(0.5, 0.15, 0.25, B('#ff2a2a')), lb = box(0.5, 0.15, 0.25, B('#2a5aff')); lr.position.set(-0.35, 1.62, -0.2); lb.position.set(0.35, 1.62, -0.2); pc.add(lr); pc.add(lb); APTX.lr = lr; APTX.lb = lb;
  for (const [x, z] of [[-0.95, 1.4], [0.95, 1.4], [-0.95, -1.4], [0.95, -1.4]]) { const w = cyl(0.36, 0.36, 0.25, M('#111'), 18); w.rotation.z = Math.PI / 2; w.position.set(x, 0.36, z); pc.add(w); }
  pc.position.set(-3.5, 0, -2.6); pc.rotation.y = Math.PI / 2; g.add(pc);
  APTX.L1 = lampLight(g, -3.8, 2.2, -2.6, '#ff3a3a', 0, 9); APTX.L2 = lampLight(g, -3.2, 2.2, -2.6, '#3a6aff', 0, 9);
  g.add(new THREE.HemisphereLight('#ffe8d0', '#5a6070', 1.1)); const sun = new THREE.DirectionalLight('#ffe0b0', 1.4); sun.position.set(10, 14, 12); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, {left: -15, right: 15, top: 15, bottom: -15}); g.add(sun);
}
function policeLights(t) { const a = Math.sin(t * 9) > 0; APTX.L1.intensity = a ? 30 : 2; APTX.L2.intensity = a ? 2 : 30; APTX.lr.material.color.set(a ? '#ff2a2a' : '#5a1010'); APTX.lb.material.color.set(a ? '#1a2a5a' : '#2a6aff'); }
// ---- POLICE STATION (open office, evidence board, reception)
const STN = newSet('station');
{ const g = STN; room(g, 16, 12, 3.6, new THREE.MeshLambertMaterial({map: paint('#5f86b6')}), new THREE.MeshLambertMaterial({map: tiles('#8a96a8', '#7a8698')}), '#e8ecf0');
  STN.cd = desk(g, -3.0, 0.0, 0, '#8a5a3a'); STN.ed = desk(g, 0.2, 0.0, 0, '#6a7a8a'); desk(g, 3.4, 0.0, 0, '#6a7a8a'); desk(g, -3.0, 3.0, 0, '#6a7a8a'); desk(g, 0.2, 3.0, 0, '#6a7a8a');
  for (const x of [-3.0, 0.2, 3.4]) chair(g, x, -0.9, 0, '#2a2d35');
  const ph = new THREE.Group(); ph.add(at(box(0.3, 0.08, 0.22, M('#1a1a22')), 0, 0, 0)); ph.add(at(box(0.3, 0.07, 0.08, M('#2a2a32')), 0, 0.08, 0)); ph.position.set(-2.3, 1.09, 0.25); g.add(ph); STN.phone = ph;
  const mob = phoneObj(); mob.position.set(-3.5, 1.06, 0.2); mob.rotation.y = -0.3; g.add(mob); STN.mob = mob;
  const board = texCanvas(512, 256, (x, w, h) => { x.fillStyle = '#c9a26a'; x.fillRect(0, 0, w, h); const pics = [[40, 30], [170, 50], [320, 30], [430, 70], [90, 150], [250, 140], [390, 160]];
    x.strokeStyle = '#d0202a'; x.lineWidth = 3; x.beginPath(); pics.forEach(([a, b], i) => { if (i) x.lineTo(a + 30, b + 30); else x.moveTo(a + 30, b + 30); }); x.stroke();
    pics.forEach(([a, b], i) => { x.fillStyle = '#f4f0e8'; x.fillRect(a, b, 64, 72); x.fillStyle = ['#5a9a5a', '#4a4a5a', '#e06a8a', '#1f3a6a', '#556b2f', '#2f6fb0', '#2fb3c0'][i]; x.fillRect(a + 6, b + 6, 52, 50); x.fillStyle = '#e0303a'; x.beginPath(); x.arc(a + 32, b + 2, 5, 0, 7); x.fill(); }); });
  const bd = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), new THREE.MeshLambertMaterial({map: board})); bd.position.set(-2.6, 2.0, -5.88); g.add(bd); g.add(at(box(4.6, 2.4, 0.06, M('#5a3a22')), -2.6, 2.0, -5.93));
  g.add(sh(at(box(3.0, 1.15, 0.8, M('#d9a066')), 5.6, 0.58, 4.2))); g.add(at(box(3.1, 0.06, 0.9, M('#f4f0e8')), 5.6, 1.18, 4.2));
  const flag = texCanvas(64, 40, (x) => { x.fillStyle = '#1f3a6a'; x.fillRect(0, 0, 64, 40); x.fillStyle = '#ffd23f'; x.beginPath(); x.arc(32, 20, 10, 0, 7); x.fill(); });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0), new THREE.MeshBasicMaterial({map: flag})); fl.position.set(5.6, 2.4, 5.88); fl.rotation.y = Math.PI; g.add(fl);
  win(g, 2.6, 2.1, -5.88, 0, skyWin('#ff9a6a', '#ffd8a8', true), 2.2, 1.4); win(g, 5.8, 2.1, -5.88, 0, skyWin('#ff9a6a', '#ffd8a8', true), 2.2, 1.4);
  plant(g, 7.2, -5.2); plant(g, -7.2, 5.2);
  for (const x of [-4, 0, 4]) { g.add(at(box(1.8, 0.08, 0.4, B('#f4f8ff')), x, 3.5, 0)); }
  STN.hemi = new THREE.HemisphereLight('#f0f4ff', '#3a3a48', 1.05); g.add(STN.hemi); STN.key = keyLight(g, [0, 3.4, 4], [-1, 0.6, -1], 60);
  STN.L = [lampLight(g, -3, 3.2, 0, '#f4f8ff', 14, 9), lampLight(g, 3, 3.2, 0, '#f4f8ff', 14, 9)];
}
function stnLights(k) { STN.hemi.intensity = 1.05 * k; STN.key.intensity = 60 * k; STN.L.forEach(l => l.intensity = 14 * k); }
// ---- CAPTAIN'S OFFICE
const CAP = newSet('captain');
{ const g = CAP; room(g, 8, 8, 3.4, new THREE.MeshLambertMaterial({map: logTex('#a8703f', '#8a5a30')}), new THREE.MeshLambertMaterial({map: tiles('#6a4a3a', '#5a3a2a')}), '#e8dcc8');
  CAP.d = desk(g, 0, -1.8, 0, '#5a3220', false); chair(g, 0, -2.7, 0, '#1a1a22');
  for (let i = 0; i < 3; i++) g.add(at(box(0.36, 0.04 + i * 0.02, 0.26, M(['#f2e6c8', '#ffd36a', '#9fd0ff'][i])), -0.5 + i * 0.3, 1.08 + i * 0.03, -1.7));
  const blinds = texCanvas(64, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#20305a' : '#3a5a9a'; x.fillRect(0, i * 8, w, 8); } x.fillStyle = '#ffd38a'; for (let i = 0; i < 12; i++) x.fillRect((i * 13) % 60, 10 + (i * 7) % 50, 3, 2); });
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.7), new THREE.MeshBasicMaterial({map: blinds})); bw.position.set(2.2, 2.0, -3.88); g.add(bw);
  const fl = texCanvas(64, 40, (x) => { x.fillStyle = '#1f3a6a'; x.fillRect(0, 0, 64, 40); x.fillStyle = '#ffd23f'; x.beginPath(); x.arc(32, 20, 10, 0, 7); x.fill(); });
  const f = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.8), new THREE.MeshBasicMaterial({map: fl})); f.position.set(-2.0, 2.3, -3.88); g.add(f);
  for (let i = 0; i < 4; i++) g.add(sh(at(box(0.5, 0.35, 0.3, M(['#c0392b', '#2980b9', '#27ae60', '#f39c12'][i])), -3.6, 0.9 + i * 0.4, -2 + i * 0.05)));
  g.add(sh(at(box(0.5, 1.8, 1.4, M('#5a3a22')), -3.7, 0.9, -2))); plant(g, 3.3, -3.3);
  g.add(new THREE.HemisphereLight('#fff0dc', '#3a2a24', 1.0)); keyLight(g, [1.6, 3.2, 2.4], [0, 0.6, -1.6]); lampLight(g, -0.8, 1.6, -1.9, '#ffd29a', 8, 5);
}
// ---- EVIDENCE STORAGE
const STO = newSet('storage');
{ const g = STO; floor(g, 14, 16, M('#5a6070'));
  for (const sx of [-1, 1]) g.add(sh(at(box(0.2, 3.6, 16, M('#7a8a9a')), sx * 6, 1.8, 0))); g.add(sh(at(box(12, 3.6, 0.2, M('#7a8a9a')), 0, 1.8, -8))); g.add(at(box(12, 0.2, 16, M('#4a5060')), 0, 3.6, 0));
  for (const x of [-4, -1.6, 1.6, 4]) { const r = new THREE.Group(); for (let lv = 0; lv < 4; lv++) { r.add(at(box(1.0, 0.05, 6, M('#9aa4b0')), 0, 0.3 + lv * 0.8, 0)); for (let i = 0; i < 7; i++) r.add(at(box(0.8, 0.45, 0.7, M(['#d9a066', '#c48a50', '#e8b878', '#a8703f'][(i + lv) % 4])), 0, 0.56 + lv * 0.8, -2.6 + i * 0.85)); }
    for (const zz of [-2.9, 2.9]) for (const xx of [-0.45, 0.45]) r.add(at(box(0.05, 3.2, 0.05, M('#6a7480')), xx, 1.6, zz)); r.position.set(x, 0, -3.5); sh(r); g.add(r); }
  g.add(sh(at(box(2.2, 0.1, 1.1, M('#8a96a2')), 0, 0.95, 2.4))); for (const a of [-1, 1]) for (const b of [-0.5, 0.5]) g.add(at(box(0.06, 0.95, 0.06, M('#4a4a55')), a, 0.47, 2.4 + b));
  const bx = new THREE.Group(); bx.add(at(box(0.7, 0.4, 0.5, M('#d9a066')), 0, 0.2, 0)); const lab = texCanvas(64, 32, (x) => { x.fillStyle = '#f4f0e8'; x.fillRect(0, 0, 64, 32); x.fillStyle = '#1a1a2a'; x.font = 'bold 12px sans-serif'; x.fillText('REEVES, M.', 4, 20); });
  const lm = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshBasicMaterial({map: lab})); lm.position.set(0, 0.22, 0.26); bx.add(lm); bx.position.set(-0.3, 1.0, 2.3); g.add(bx);
  const rec = new THREE.Group(); rec.add(at(box(0.22, 0.06, 0.12, M('#1a1a22')), 0, 0, 0)); const led = sph(0.02, B('#ff2a2a')); led.position.set(0.08, 0.035, 0.05); rec.add(led); rec.position.set(0.5, 1.04, 2.5); g.add(rec); STO.led = led;
  const door = box(1.4, 2.6, 0.1, M('#2f4f7f')); door.position.set(0, 1.3, 7.9); g.add(door); STO.doorL = lampLight(g, 0, 2.6, 7.0, '#fff0c0', 14, 7);
  STO.bulb = at(sph(0.14, B('#fff1c4')), 0, 2.9, 2.4); g.add(STO.bulb); STO.bL = lampLight(g, 0, 2.7, 2.4, '#ffe2b0', 26, 10);
  for (const z of [-6, -2]) lampLight(g, 0, 3.2, z, '#cfe0ff', 9, 7);
  g.add(new THREE.HemisphereLight('#dfe8ff', '#2a2f3a', 0.85));
}
// ---- RESTAURANT (seen through CCTV)
const RST = newSet('restaurant');
{ const g = RST; room(g, 12, 10, 3.4, new THREE.MeshLambertMaterial({map: paint('#c0394b')}), new THREE.MeshLambertMaterial({map: tiles('#f4f0e8', '#2a2a32')}), '#3a2420');
  for (const [x, z] of [[-3, -2], [0, -2], [3, -2], [-3, 1.5], [3, 1.5], [0, 1.5]]) { g.add(sh(at(cyl(0.6, 0.6, 0.06, M('#f4f0e8'), 20), x, 0.95, z))); g.add(at(cyl(0.06, 0.08, 0.95, M('#2a2a32')), x, 0.47, z)); chair(g, x - 0.9, z, Math.PI / 2, '#2f6f8a'); chair(g, x + 0.9, z, -Math.PI / 2, '#2f6f8a'); g.add(at(sph(0.06, B('#ffd27a')), x, 1.05, z)); }
  const env = box(0.3, 0.02, 0.2, M('#f2e6c8')); env.position.set(0.2, 0.99, 1.5); g.add(env); RST.env = env;
  const neon = box(3, 0.4, 0.05, B('#ff5ad8')); neon.position.set(0, 2.7, -4.9); g.add(neon);
  for (const x of [-3, 0, 3]) lampLight(g, x, 2.6, 0, '#ffc98a', 12, 7);
  g.add(new THREE.HemisphereLight('#ffe0c8', '#3a2420', 0.95));
}
// ---- PRISON CORRIDOR (wall phone, camera above the door)
const PRS = newSet('prison');
{ const g = PRS; floor(g, 12, 14, M('#7a8090'));
  for (const sx of [-1, 1]) g.add(sh(at(box(0.2, 3.4, 14, M('#a8b4c4')), sx * 2.5, 1.7, 0))); g.add(at(box(5, 0.2, 14, M('#6a7080')), 0, 3.4, 0)); g.add(sh(at(box(5, 3.4, 0.2, M('#a8b4c4')), 0, 1.7, -6)));
  const door = box(1.3, 2.5, 0.1, M('#4a5a7a')); door.position.set(0, 1.25, -5.88); g.add(door);
  for (let x = -0.6; x <= 0.6; x += 0.2) g.add(at(cyl(0.025, 0.025, 1.0, M('#2a2d35')), x, 1.9, -5.8));
  const cam_ = new THREE.Group(); cam_.add(at(box(0.3, 0.18, 0.4, M('#f4f4f8')), 0, 0, 0)); cam_.add(at(cyl(0.06, 0.06, 0.1, M('#111')), 0, 0, 0.23)); cam_.children[1].rotation.x = Math.PI / 2; const cl = sph(0.025, B('#ff2a2a')); cl.position.set(0.1, 0.05, 0.2); cam_.add(cl); cam_.position.set(0, 2.85, -5.6); cam_.rotation.x = 0.4; g.add(cam_); PRS.led = cl;
  const pic = box(0.28, 0.2, 0.01, M('#f6f0e2')); pic.position.set(0, 2.62, -5.86); g.add(pic); PRS.pic = pic;
  const wp = new THREE.Group(); wp.add(at(box(0.3, 0.5, 0.12, M('#2a2d35')), 0, 0, 0)); wp.add(at(box(0.08, 0.32, 0.08, M('#1a1a22')), -0.12, 0.02, 0.1)); wp.position.set(-2.38, 1.7, -1.5); wp.rotation.y = Math.PI / 2; g.add(wp);
  for (const z of [-4, 0, 4]) lampLight(g, 0, 3.2, z, '#e8f0ff', 12, 7);
  g.add(new THREE.HemisphereLight('#c8d8ff', '#2a2f3a', 1.0)); keyLight(g, [1.5, 3.2, 2], [-1.5, 1, -2], 45);
}
function showSet(name) { for (const k in SETS) SETS[k].visible = k === name; }
const BGC = {house: '#1a1410', apt: '#1a1410', aptx: '#9fd0ff', station: '#141820', captain: '#1a1410', storage: '#101218', restaurant: '#1a0e10', prison: '#141820'};
