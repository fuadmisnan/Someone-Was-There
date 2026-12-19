
// ================= MANSION STORY: people =================
const CARTER = person({top: '#4a4f5c', coat: '#c9a066', pants: '#3a3a44', hair: 'short', hairColor: '#3b2a20', skin: '#e2b48c', hat: '#5a3e2b', tie: '#8a1f2b'});
const RICHARD = person({top: '#55606f', pants: '#3f4754', hair: 'short', hairColor: '#9a9a9a', skin: '#f0c9a8', tie: '#1d3a6b'});
const EMILY = person({top: '#25b3a0', pants: '#2b2f45', hair: 'long', hairColor: '#8a3b22', skin: '#f3d0b0', shoe: '#5a2b2b'});
const MARGARET = person({top: '#2c3e66', skirt: '#2c3e66', apron: true, hair: 'bun', hairColor: '#c9c9c9', skin: '#ecc9ad', scale: 0.94, white: true});
const THOMAS = person({top: '#1f2a44', pants: '#1f2a44', hair: 'short', hairColor: '#1a1414', skin: '#e8c09a', tie: '#d4a53c', glasses: true});
const DANIEL = person({top: '#2f5a44', pants: '#26262e', hair: 'short', hairColor: '#111', skin: '#d9a57f'});
const VICTORIA = person({top: '#b3263a', skirt: '#b3263a', hair: 'long', hairColor: '#e0b85a', skin: '#f3d3b8', shadow: true});
const FIFTH = person({top: '#141218', pants: '#141218', skin: '#141218', hood: true, faceless: true, shoe: '#0c0b0f', shadow: false});
const HOODED = person({top: '#1d2420', pants: '#1a1a20', skin: '#d9a57f', hood: true, faceless: true});
const PEOPLE = [CARTER, RICHARD, EMILY, MARGARET, THOMAS, DANIEL, VICTORIA, FIFTH, HOODED];
const glowW = new THREE.PointLight('#a9c4ff', 0, 3.5, 2); scene.add(glowW);

// ================= sets =================
const SETS = {};
function newSet(name) { const g = new THREE.Group(); g.visible = false; scene.add(g); SETS[name] = g; return g; }
function floor(g, w, d, mat, y = 0) { const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); f.rotation.x = -Math.PI / 2; f.position.y = y; f.receiveShadow = true; g.add(f); return f; }
function texCanvas(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); return t; }
const woodTex = texCanvas(256, 256, (x, w, h) => { x.fillStyle = '#8a5a34'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#94633b' : '#7d5130'; x.fillRect(0, i * 32, w, 30); } }, [4, 4]);
const wallpaper = (base, dot) => texCanvas(128, 128, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); x.fillStyle = dot; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(16 + i * 32 + (j % 2) * 16, 16 + j * 32, 5, 0, 7); x.fill(); } }, [6, 2]);
function room(g, w, d, h, wallMat, floorMat, ceil = '#f2e6d0') {
  floor(g, w, d, floorMat);
  g.add(sh(at(box(w, h, 0.2, wallMat), 0, h / 2, -d / 2))); g.add(sh(at(box(0.2, h, d, wallMat), -w / 2, h / 2, 0))); g.add(sh(at(box(0.2, h, d, wallMat), w / 2, h / 2, 0)));
  g.add(at(box(w, 0.2, d, M(ceil)), 0, h, 0));
  const base = M('#3a2418'); g.add(at(box(w, 0.25, 0.05, base), 0, 0.12, -d / 2 + 0.12));
}
function painting(g, x, y, z, ry, w, h, colors) {
  const t = texCanvas(128, 96, (c) => { const gr = c.createLinearGradient(0, 0, 128, 96); colors.forEach((col, i) => gr.addColorStop(i / (colors.length - 1), col)); c.fillStyle = gr; c.fillRect(0, 0, 128, 96); c.fillStyle = 'rgba(255,255,255,0.25)'; c.beginPath(); c.arc(80, 40, 18, 0, 7); c.fill(); });
  const f = box(w + 0.16, h + 0.16, 0.06, M('#c9a23c')); f.position.set(x, y, z); f.rotation.y = ry; g.add(f);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({map: t})); p.position.set(x, y, z); p.rotation.y = ry; p.translateZ(0.035); g.add(p);
}
function lampLight(g, x, y, z, col = '#ffc98a', inten = 10, dist = 8) { const L = new THREE.PointLight(col, inten, dist, 1.6); L.position.set(x, y, z); g.add(L); return L; }
function chair(g, x, z, ry, col = '#6b3b2a') { const c = new THREE.Group(); c.add(sh(at(box(0.7, 0.1, 0.7, M(col)), 0, 0.5, 0))); c.add(sh(at(box(0.7, 1.0, 0.1, M(col)), 0, 1.0, -0.33))); for (const a of [-0.3, 0.3]) for (const b of [-0.3, 0.3]) c.add(at(box(0.07, 0.5, 0.07, M('#3a2418')), a, 0.25, b)); c.position.set(x, 0, z); c.rotation.y = ry; g.add(c); return c; }
function shelfBooks(g, x, y, z, w, ry = 0) {
  const s = new THREE.Group(); const cols = ['#c0392b', '#2980b9', '#27ae60', '#f39c12', '#8e44ad', '#d35400', '#16a085', '#e8d5a3'];
  for (let lv = 0; lv < 5; lv++) { s.add(at(box(w, 0.06, 0.45, M('#5a3a22')), 0, lv * 0.6, 0)); let bx = -w / 2 + 0.1; let i = 0;
    while (bx < w / 2 - 0.15) { const bw = 0.08 + ((i * 7 + lv * 3) % 5) * 0.025; const bh = 0.36 + ((i * 5 + lv) % 4) * 0.04; s.add(at(box(bw, bh, 0.32, M(cols[(i + lv * 3) % cols.length])), bx + bw / 2, lv * 0.6 + bh / 2 + 0.03, 0)); bx += bw + 0.015; i++; } }
  s.add(at(box(0.08, 3.0, 0.47, M('#4a2e1a')), -w / 2, 1.4, 0)); s.add(at(box(0.08, 3.0, 0.47, M('#4a2e1a')), w / 2, 1.4, 0));
  s.position.set(x, y, z); s.rotation.y = ry; sh(s); g.add(s); return s;
}

// ---- STUDY (desk at origin-ish, body beside desk)
const STUDY = newSet('study');
{
  const g = STUDY; room(g, 10, 10, 3.8, new THREE.MeshLambertMaterial({map: wallpaper('#6e1f2e', '#8f3445')}), new THREE.MeshLambertMaterial({map: woodTex}));
  shelfBooks(g, -1.2, 0.3, -4.7, 5.2);
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.2), M('#1f5c7a')); rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.01, 0.2); g.add(rug);
  const rug2 = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 2.8), M('#e0b14a')); rug2.rotation.x = -Math.PI / 2; rug2.position.set(0, 0.015, 0.2); g.add(rug2);
  const rug3 = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 2.5), M('#245f80')); rug3.rotation.x = -Math.PI / 2; rug3.position.set(0, 0.02, 0.2); g.add(rug3);
  g.add(sh(at(box(2.8, 0.12, 1.3, M('#5a3220')), 0, 1.05, -1.6)));
  for (const lx of [-1.2, 1.2]) g.add(sh(at(box(0.3, 1.0, 1.2, M('#4a2818')), lx, 0.5, -1.6)));
  const lamp = new THREE.Group(); lamp.add(at(cyl(0.04, 0.04, 0.4, M('#c9a23c')), 0, 0.2, 0)); const shade = cyl(0.12, 0.22, 0.16, B('#3ddc84')); shade.position.y = 0.42; lamp.add(shade); lamp.position.set(-0.9, 1.11, -1.8); g.add(lamp);
  lampLight(g, -0.9, 1.5, -1.6, '#ffe2a8', 6, 5);
  g.add(sh(at(box(0.45, 0.02, 0.6, M('#f4efe2')), 0.2, 1.12, -1.5)));
  const glass = cyl(0.06, 0.05, 0.18, M('#bfe8ff', {transparent: true, opacity: 0.6})); glass.position.set(0.8, 1.2, -1.4); g.add(glass);
  const frame = box(0.3, 0.24, 0.03, M('#c9a23c')); frame.position.set(0.5, 1.24, -1.85); frame.rotation.x = -0.25; g.add(frame); STUDY.photo = frame;
  chair(g, 0, -2.6, 0, '#7a2a2a');
  // window with locked latch (left wall)
  const win = box(0.05, 1.8, 1.6, B('#24305e')); win.position.set(-4.88, 2.0, 0.5); g.add(win);
  g.add(at(box(0.06, 0.08, 1.7, M('#c9a23c')), -4.86, 2.0, 0.5)); const latch = box(0.12, 0.14, 0.1, M('#d4af37')); latch.position.set(-4.8, 1.96, 0.5); g.add(latch); STUDY.latch = latch;
  for (const cz of [-0.55, 1.55]) g.add(sh(at(box(0.12, 2.6, 0.5, M('#2a6e5a')), -4.82, 1.9, cz)));
  // door (front wall at +z: use a partial wall) and fireplace on right
  g.add(sh(at(box(10, 3.8, 0.2, new THREE.MeshLambertMaterial({map: wallpaper('#6e1f2e', '#8f3445')})), 0, 1.9, 5)));
  const door = box(1.3, 2.5, 0.08, M('#5a3220')); door.position.set(2.8, 1.25, 4.88); g.add(door); g.add(at(sph(0.07, M('#d4af37')), 2.3, 1.2, 4.82));
  g.add(sh(at(box(0.6, 1.4, 2.2, M('#7d6a5a')), 4.7, 0.7, -0.5))); const fire = box(0.1, 0.7, 1.2, B('#ff7a1a')); fire.position.set(4.38, 0.5, -0.5); g.add(fire);
  STUDY.fireL = lampLight(g, 3.8, 0.9, -0.5, '#ff8a3c', 12, 7);
  painting(g, 4.88, 2.4, 2.2, -Math.PI / 2, 1.4, 1.0, ['#f5a623', '#d0021b', '#4a90e2']);
  g.add(new THREE.HemisphereLight('#ffe7c4', '#3a2420', 0.85));
  const key = new THREE.SpotLight('#fff1d6', 70, 16, 0.9, 0.6, 1.2); key.position.set(1.5, 3.7, 1.5); key.target.position.set(0.5, 0, -1); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); g.add(key); g.add(key.target);
  const police = new THREE.PointLight('#ff2a2a', 0, 9, 1.4); police.position.set(-5.5, 2.2, 0.5); g.add(police); STUDY.police = police;
}
// ---- HALL (corridor, study door at the far end)
const HALL = newSet('hall');
{
  const g = HALL; const wp = new THREE.MeshLambertMaterial({map: wallpaper('#1f4d3a', '#2f6b52')});
  floor(g, 5, 26, new THREE.MeshLambertMaterial({map: woodTex}));
  const run = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 26), M('#8e1f2f')); run.rotation.x = -Math.PI / 2; run.position.y = 0.01; g.add(run);
  for (const sx of [-1, 1]) g.add(sh(at(box(0.2, 3.6, 26, wp), sx * 2.5, 1.8, 0)));
  g.add(at(box(5, 0.2, 26, M('#efe3cc')), 0, 3.6, 0)); g.add(sh(at(box(5, 3.6, 0.2, wp), 0, 1.8, -13)));
  const sd = box(1.3, 2.5, 0.08, M('#5a3220')); sd.position.set(0, 1.25, -12.88); g.add(sd);
  const gap = box(1.2, 0.04, 0.02, B('#ffcf85')); gap.position.set(0, 0.02, -12.84); g.add(gap);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.25), new THREE.MeshBasicMaterial({map: textTex('STUDY', 128, 36, '#c9a23c', '#2a1a10', 'bold 24px Poppins')})); sign.position.set(0, 2.7, -12.86); g.add(sign);
  for (let z = 9; z > -12; z -= 4.2) {
    for (const sx of [-1, 1]) { const d = box(0.08, 2.4, 1.1, M('#5a3220')); d.position.set(sx * 2.4, 1.2, z); g.add(d); }
    painting(g, -2.38, 2.2, z - 2.1, Math.PI / 2, 1.0, 0.7, ['#f7b733', '#fc4a1a']); painting(g, 2.38, 2.2, z - 2.1, -Math.PI / 2, 1.0, 0.7, ['#43cea2', '#185a9d']);
    for (const sx of [-1, 1]) { g.add(at(sph(0.1, B('#ffd38a')), sx * 2.3, 2.6, z - 1)); lampLight(g, sx * 2.0, 2.6, z - 1, '#ffc98a', 4, 5); }
  }
  g.add(new THREE.HemisphereLight('#ffe7c4', '#2a2020', 0.7));
  const s = new THREE.SpotLight('#fff1d6', 55, 18, 0.8, 0.6, 1.3); s.position.set(0, 3.4, 4); s.target.position.set(0, 0, -2); s.castShadow = true; g.add(s); g.add(s.target);
}
// ---- DINING
const DINING = newSet('dining');
{
  const g = DINING; room(g, 10, 10, 3.8, new THREE.MeshLambertMaterial({map: wallpaper('#244a6e', '#33628f')}), new THREE.MeshLambertMaterial({map: woodTex}));
  g.add(sh(at(box(1.3, 0.1, 4.6, M('#6b3a22')), 0, 1.0, 0))); g.add(sh(at(box(1.34, 0.04, 4.64, M('#f2ead8')), 0, 1.06, 0)));
  for (const z of [-1.8, 1.8]) g.add(at(box(0.15, 0.95, 0.15, M('#4a2818')), 0, 0.48, z));
  for (const z of [-1.4, 0, 1.4]) { chair(g, -1.0, z, Math.PI / 2, '#8a2b3a'); chair(g, 1.0, z, -Math.PI / 2, '#8a2b3a'); }
  for (const z of [-1, 1]) { g.add(at(cyl(0.05, 0.07, 0.35, M('#d4af37')), 0, 1.25, z)); g.add(at(sph(0.05, B('#ffd27a')), 0, 1.46, z)); }
  const ch = new THREE.Group(); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; ch.add(at(sph(0.09, B('#fff0c0')), Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6)); }
  ch.add(at(cyl(0.65, 0.65, 0.05, M('#d4af37'), 24), 0, 0.05, 0)); ch.position.set(0, 3.0, 0); g.add(ch); lampLight(g, 0, 2.8, 0, '#ffd9a0', 18, 9);
  painting(g, -4.88, 2.2, 0, Math.PI / 2, 2.2, 1.4, ['#ff9a8b', '#ff6a88', '#ff99ac']); painting(g, 0, 2.2, -4.88, 0, 2.0, 1.3, ['#56ccf2', '#2f80ed']);
  const win = box(0.05, 2, 1.6, B('#2a3a7a')); win.position.set(4.88, 2, -1.5); g.add(win);
  g.add(new THREE.HemisphereLight('#ffe7c4', '#2a2430', 0.85));
  const k = new THREE.SpotLight('#fff1d6', 50, 14, 0.9, 0.6, 1.2); k.position.set(2, 3.6, 2.5); k.target.position.set(0, 0.8, 0); k.castShadow = true; g.add(k); g.add(k.target);
}
// ---- LIVING ROOM
const LIVING = newSet('living');
{
  const g = LIVING; room(g, 10, 10, 3.8, new THREE.MeshLambertMaterial({map: wallpaper('#5b3a6e', '#7a4f92')}), new THREE.MeshLambertMaterial({map: woodTex}));
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), M('#e8a33d')); rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.01, 0); g.add(rug);
  const sofa = new THREE.Group(); sofa.add(sh(at(box(3, 0.45, 1.0, M('#2a8c82')), 0, 0.42, 0))); sofa.add(sh(at(box(3, 0.85, 0.28, M('#2a8c82')), 0, 0.9, -0.45)));
  for (const sx of [-1.5, 1.5]) sofa.add(sh(at(box(0.28, 0.7, 1.0, M('#237a71')), sx, 0.6, 0))); sofa.position.set(0, 0, -1.6); g.add(sofa);
  for (const [x, c] of [[-0.9, '#f5c542'], [0.9, '#ef6c57']]) g.add(sh(at(box(0.5, 0.45, 0.15, M(c)), x, 0.85, -1.9)));
  g.add(sh(at(box(1.6, 0.4, 0.8, M('#6b3a22')), 0, 0.2, 0.3)));
  g.add(sh(at(box(1.0, 1.0, 0.9, M('#b54a5a')), 2.6, 0.5, 0.4)));
  g.add(sh(at(box(2.4, 1.6, 0.6, M('#e3d6c2')), -1.0, 0.8, -4.65))); const fire = box(1.2, 0.7, 0.1, B('#ff7a1a')); fire.position.set(-1.0, 0.55, -4.33); g.add(fire); lampLight(g, -1.0, 0.9, -3.6, '#ff8a3c', 10, 7);
  const tv = box(1.6, 0.9, 0.08, B('#20304a')); tv.position.set(2.2, 1.8, -4.85); g.add(tv);
  g.add(at(cyl(0.25, 0.3, 0.45, B('#ffe0a8')), -3.6, 1.6, -1.6)); lampLight(g, -3.4, 1.8, -1.4, '#ffd29a', 10, 7);
  painting(g, 4.88, 2.2, -1, -Math.PI / 2, 1.6, 1.2, ['#a1ffce', '#faffd1']);
  g.add(new THREE.HemisphereLight('#ffe7c4', '#2a2430', 0.9));
  const k = new THREE.SpotLight('#fff1d6', 50, 14, 0.9, 0.6, 1.2); k.position.set(1.5, 3.6, 2.5); k.target.position.set(0, 0.8, -1); k.castShadow = true; g.add(k); g.add(k.target);
}
// ---- KITCHEN
const KITCHEN = newSet('kitchen');
{
  const g = KITCHEN; const tiles = texCanvas(128, 128, (x, w, h) => { x.fillStyle = '#f2f2ea'; x.fillRect(0, 0, w, h); x.fillStyle = '#d9d2c4'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) x.fillRect(i * 32, j * 32, 32, 32); }, [8, 8]);
  room(g, 10, 10, 3.6, M('#f3dfa0'), new THREE.MeshLambertMaterial({map: tiles}));
  for (let i = 0; i < 6; i++) { g.add(sh(at(box(1.2, 0.95, 0.7, M('#3f8fbf')), -3 + i * 1.22, 0.48, -4.55))); g.add(at(box(1.15, 0.8, 0.45, M('#5fb0dd')), -3 + i * 1.22, 2.5, -4.7)); }
  g.add(sh(at(box(7.4, 0.06, 0.74, M('#efe7da')), 0.05, 0.98, -4.55)));
  g.add(sh(at(box(2.6, 0.95, 1.1, M('#3f8fbf')), 0, 0.48, 0))); g.add(sh(at(box(2.7, 0.06, 1.2, M('#efe7da')), 0, 0.98, 0)));
  const kettle = sph(0.17, M('#e2523d')); kettle.position.set(-2.4, 1.15, -4.5); g.add(kettle);
  const lap = new THREE.Group(); lap.add(at(box(0.6, 0.03, 0.42, M('#30333a')), 0, 0, 0)); const scr = box(0.58, 0.38, 0.02, B('#9fd0ff')); scr.position.set(0, 0.2, -0.2); scr.rotation.x = -0.25; lap.add(scr);
  lap.position.set(0.2, 1.02, 0.1); g.add(lap); KITCHEN.laptop = lap;
  const tbl = new THREE.Group(); tbl.add(sh(at(cyl(0.6, 0.6, 0.06, M('#a0643a'), 24), 0, 0.8, 0))); tbl.add(at(cyl(0.06, 0.08, 0.8, M('#5a3220')), 0, 0.4, 0));
  const cup = cyl(0.07, 0.06, 0.1, M('#ffffff')); cup.position.set(-0.15, 0.88, 0.05); tbl.add(cup); tbl.position.set(-2.6, 0, 2.2); g.add(tbl);
  chair(g, -3.5, 2.2, Math.PI / 2, '#d35f45'); chair(g, -1.7, 2.2, -Math.PI / 2, '#d35f45');
  const win = box(2, 1.4, 0.05, B('#2b3d7a')); win.position.set(3.2, 2.3, -4.88); g.add(win);
  for (const x of [-1, 1]) { g.add(at(cyl(0.3, 0.3, 0.2, B('#fff3d6'), 20), x, 3.4, 0)); lampLight(g, x, 3.1, 0, '#fff0d0', 12, 8); }
  g.add(new THREE.HemisphereLight('#fff2dc', '#4a4038', 1.0));
  const k = new THREE.SpotLight('#fff6e6', 45, 14, 0.9, 0.6, 1.2); k.position.set(1.5, 3.5, 3); k.target.position.set(0, 0.8, 0); k.castShadow = true; g.add(k); g.add(k.target);
}
// ---- EVIDENCE ROOM (police)
const EVID = newSet('evid');
{
  const g = EVID; room(g, 10, 10, 3.6, M('#3d5a73'), M('#4a4f5a'), '#d8dde2');
  const board = box(4.4, 2.2, 0.08, M('#c49a6c')); board.position.set(0, 2.1, -4.85); g.add(board);
  const cols = ['#ffffff', '#ffe066', '#ff8fab', '#a0e7e5', '#ffffff', '#ffe066', '#b4f8c8', '#fbe7c6'];
  const pts = [];
  for (let i = 0; i < 8; i++) { const x = -1.8 + (i % 4) * 1.2, y = 2.6 - Math.floor(i / 4) * 1.0; g.add(at(box(0.5, 0.4 + (i % 2) * 0.15, 0.02, M(cols[i])), x, y, -4.79)); g.add(at(sph(0.04, B('#e33')), x, y + 0.22, -4.77)); pts.push([x, y + 0.22]); }
  for (const [a, b] of [[0, 5], [1, 6], [2, 4], [3, 7], [0, 2], [5, 7]]) { const [x1, y1] = pts[a], [x2, y2] = pts[b]; const L = Math.hypot(x2 - x1, y2 - y1); const s = box(L, 0.02, 0.01, B('#d61f1f')); s.position.set((x1 + x2) / 2, (y1 + y2) / 2, -4.76); s.rotation.z = Math.atan2(y2 - y1, x2 - x1); g.add(s); }
  g.add(sh(at(box(2.6, 0.08, 1.2, M('#5a4636')), 0, 1.0, -2.6)));
  const mon = box(1.0, 0.65, 0.06, M('#1a1a1f')); mon.position.set(0, 1.5, -2.95); g.add(mon); const scr = box(0.92, 0.56, 0.02, B('#2affb4')); scr.position.set(0, 1.5, -2.91); g.add(scr); EVID.scr = scr;
  chair(g, 0, -1.6, Math.PI, '#2a2d35');
  for (let i = 0; i < 3; i++) g.add(sh(at(box(0.7, 1.4, 0.6, M('#7a8794')), 3.6, 0.7, -4.4 + i * 0.75)));
  g.add(at(cyl(0.25, 0.25, 0.1, B('#e8f0ff'), 20), 0, 3.5, -1.5)); lampLight(g, 0, 3.2, -1.5, '#e8f0ff', 14, 9);
  g.add(new THREE.HemisphereLight('#dfe8ff', '#2a2f3a', 0.9));
  const k = new THREE.SpotLight('#fff1d6', 40, 12, 0.9, 0.6, 1.2); k.position.set(-1.5, 3.4, 1.5); k.target.position.set(0, 1, -2.5); k.castShadow = true; g.add(k); g.add(k.target);
  const desk = new THREE.PointLight('#2affb4', 4, 4, 2); desk.position.set(0, 1.5, -2.6); g.add(desk);
}
// ---- RAILWAY STATION (night, foggy, coloured lamps)
const RAIL = newSet('rail');
{
  const g = RAIL; floor(g, 80, 80, M('#3a3450'));
  g.add(sh(at(box(4, 0.8, 40, M('#8a8296')), -3, 0.4, -6)));
  for (const x of [0.4, 1.9]) g.add(at(box(0.12, 0.12, 40, M('#b0b0b8')), x, 0.08, -6));
  for (let z = 12; z > -26; z -= 1.2) g.add(at(box(2.4, 0.06, 0.3, M('#5a4030')), 1.15, 0.03, z));
  g.add(sh(at(box(3.6, 3.2, 8, M('#b0573e')), -6.4, 1.6, -10))); g.add(at(box(0.05, 1.2, 1.6, B('#ffd27a')), -4.58, 1.8, -9)); g.add(at(box(4, 0.3, 8.6, M('#5a2a20')), -6.4, 3.3, -10));
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), new THREE.MeshBasicMaterial({map: textTex('OLD MILL STATION', 256, 48, '#1f3c5c', '#ffffff', 'bold 26px Poppins')})); sign.position.set(-4.55, 2.8, -10); sign.rotation.y = Math.PI / 2; g.add(sign);
  for (const [z, c] of [[4, '#ffb36b'], [-6, '#ff6b9a'], [-16, '#ffb36b']]) { g.add(sh(at(cyl(0.07, 0.09, 4, M('#222')), -1.4, 2.8, z))); g.add(at(sph(0.2, B(c)), -1.4, 4.85, z)); lampLight(g, -1.4, 4.6, z, c, 26, 12); }
  const car = new THREE.Group(); car.add(sh(at(box(1.9, 0.6, 4.2, M('#2f6fd6')), 0, 0.65, 0))); car.add(sh(at(box(1.7, 0.6, 2.2, M('#2a5fb8')), 0, 1.25, -0.2)));
  car.add(at(box(1.72, 0.45, 2.0, B('#1a2238')), 0, 1.27, -0.2));
  for (const [x, z] of [[-0.95, 1.4], [0.95, 1.4], [-0.95, -1.4], [0.95, -1.4]]) { const w = cyl(0.36, 0.36, 0.25, M('#111'), 18); w.rotation.z = Math.PI / 2; w.position.set(x, 0.36, z); car.add(w); }
  const dr = box(0.08, 0.6, 1.1, M('#2f6fd6')); dr.position.set(1.4, 0.95, 0.4); dr.rotation.y = -0.9; car.add(dr);
  const bc = box(0.6, 0.4, 0.15, M('#6b3a1e')); bc.position.set(0.3, 1.0, 0.3); car.add(bc);
  car.position.set(5.0, 0, -3); car.rotation.y = 0.25; sh(car); g.add(car); RAIL.car = car;
  g.add(new THREE.HemisphereLight('#8f86ff', '#2a2030', 0.75));
  const moon = new THREE.DirectionalLight('#b4a8ff', 0.8); moon.position.set(-20, 30, 10); g.add(moon);
}
// ---- HOTEL / APARTMENT ROOM
const HOTEL = newSet('hotel');
{
  const g = HOTEL; room(g, 10, 10, 3.4, new THREE.MeshLambertMaterial({map: wallpaper('#c9b28a', '#b39a70')}), M('#7a4a3a'));
  g.add(sh(at(box(2.2, 0.55, 3.0, M('#f0e8de')), 3.2, 0.3, -2.8))); g.add(sh(at(box(2.3, 1.2, 0.15, M('#6b3a22')), 3.2, 0.8, -4.3)));
  g.add(sh(at(box(2.1, 0.1, 1.8, M('#c0394b')), 3.2, 0.62, -2.2)));
  g.add(sh(at(cyl(0.7, 0.7, 0.06, M('#5a3a22'), 24), 0, 0.85, 0))); g.add(at(cyl(0.07, 0.09, 0.85, M('#3a2418')), 0, 0.42, 0));
  chair(g, 0, -1.1, 0, '#3f6f8f'); chair(g, 0, 1.1, Math.PI, '#3f6f8f');
  const win = box(2.4, 1.6, 0.05, B('#1c1440')); win.position.set(-2.0, 2.0, -4.88); g.add(win);
  HOTEL.neon = lampLight(g, -2.0, 2.0, -4.0, '#ff4fd8', 12, 8); HOTEL.neon2 = lampLight(g, -1.0, 1.8, -4.0, '#3fd0ff', 10, 8);
  g.add(at(cyl(0.2, 0.28, 0.35, B('#ffe0a8')), 4.6, 1.2, -4.0)); lampLight(g, 4.4, 1.4, -3.6, '#ffd29a', 8, 6);
  const hang = sph(0.12, B('#fff1c4')); hang.position.set(0, 2.9, 0); g.add(hang); lampLight(g, 0, 2.7, 0, '#ffe7b8', 14, 7);
  g.add(new THREE.HemisphereLight('#ffe7c4', '#2a2430', 0.75));
  const k = new THREE.SpotLight('#fff1d6', 40, 10, 0.9, 0.6, 1.2); k.position.set(1.2, 3.3, 2.5); k.target.position.set(0, 0.8, 0); k.castShadow = true; g.add(k); g.add(k.target);
}
// ---- EXTERIOR (mansion at night, police lights)
const EXT = newSet('ext');
{
  const g = EXT; floor(g, 200, 200, M('#2f5a3a'));
  const drive = new THREE.Mesh(new THREE.PlaneGeometry(6, 40), M('#8a8296')); drive.rotation.x = -Math.PI / 2; drive.position.set(0, 0.01, 0); g.add(drive);
  const hs = new THREE.Group();
  hs.add(sh(at(box(24, 9, 8, M('#e9dcc7')), 0, 4.5, 0))); hs.add(sh(at(box(26, 0.6, 9, M('#5a3a2a')), 0, 9.3, 0)));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(14, 4, 4), M('#4a2f3f')); roof.rotation.y = Math.PI / 4; roof.scale.set(1.25, 1, 0.45); roof.position.set(0, 11.4, 0); hs.add(roof);
  for (const x of [-3, -1, 1, 3]) hs.add(sh(at(cyl(0.3, 0.35, 7, M('#ffffff')), x, 3.5, 4.4)));
  hs.add(sh(at(box(8, 0.5, 2, M('#f2e8d6')), 0, 7.1, 4.6)));
  hs.add(at(box(1.6, 2.8, 0.1, M('#5a3220')), 0, 1.4, 4.02));
  EXT.wins = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++) { if (r === 0 && (c === 3 || c === 4)) continue; const lit = (c + r) % 3 !== 0; const w = box(1.4, 1.8, 0.1, B(lit ? '#ffcf6a' : '#2a2f55')); w.position.set(-10 + c * 2.85, 2.2 + r * 4, 4.03); hs.add(w); EXT.wins.push(w); }
  const sdoor = box(1.2, 2.4, 0.1, M('#3a2418')); sdoor.position.set(9.5, 1.2, 4.04); hs.add(sdoor); hs.add(at(sph(0.15, B('#fff1c4')), 9.5, 2.8, 4.3));
  hs.position.set(0, 0, -20); g.add(hs); EXT.house = hs;
  for (const x of [-14, 14, -18, 18]) { const t = new THREE.Group(); t.add(at(cyl(0.25, 0.35, 3, M('#3a2418')), 0, 1.5, 0)); for (const [bx, by, r] of [[0, 3.6, 1.6], [-0.8, 3.2, 1.1], [0.9, 3.3, 1.2], [0, 4.6, 1.1]]) t.add(at(new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), M('#1f6b4a', {flatShading: true})), bx, by, 0)); t.position.set(x, 0, -12 + (x > 0 ? 2 : 0)); sh(t); g.add(t); }
  const pcar = (x, z, ry) => { const c = new THREE.Group(); c.add(sh(at(box(1.9, 0.6, 4.2, M('#f4f4f4')), 0, 0.65, 0))); c.add(sh(at(box(1.7, 0.55, 2.0, M('#1a1a22')), 0, 1.2, -0.2)));
    c.add(at(box(1.9, 0.3, 0.9, M('#1f3a8a')), 0, 0.65, 0.6)); const r = box(0.5, 0.15, 0.3, B('#ff2a2a')); r.position.set(-0.3, 1.55, -0.2); const b = box(0.5, 0.15, 0.3, B('#2a5bff')); b.position.set(0.3, 1.55, -0.2); c.add(r, b);
    const lr = new THREE.PointLight('#ff2a2a', 0, 12, 1.4); lr.position.set(-0.5, 1.9, -0.2); const lb = new THREE.PointLight('#2a5bff', 0, 12, 1.4); lb.position.set(0.5, 1.9, -0.2); c.add(lr, lb);
    for (const [wx, wz] of [[-0.95, 1.4], [0.95, 1.4], [-0.95, -1.4], [0.95, -1.4]]) { const w = cyl(0.36, 0.36, 0.25, M('#111'), 18); w.rotation.z = Math.PI / 2; w.position.set(wx, 0.36, wz); c.add(w); }
    c.position.set(x, 0, z); c.rotation.y = ry; sh(c); g.add(c); return {r, b, lr, lb}; };
  EXT.pc = [pcar(-3.6, -6, 0.3), pcar(4.2, -9, -0.5)];
  g.add(new THREE.HemisphereLight('#8f86ff', '#1c2a20', 0.85));
  const moon = new THREE.DirectionalLight('#b4a8ff', 0.9); moon.position.set(-20, 30, 20); g.add(moon);
  const porch = new THREE.SpotLight('#ffd9a0', 80, 20, 0.9, 0.5, 1.2); porch.position.set(0, 7, -14); porch.target.position.set(0, 0, -12); porch.castShadow = true; g.add(porch); g.add(porch.target);
  const side = new THREE.PointLight('#fff1c4', 10, 8, 1.6); side.position.set(9.5, 2.8, -15.5); g.add(side);
}
function policeLights(t, list) { const ph = Math.sin(t * 9) > 0; list.forEach(p => { p.lr.intensity = ph ? 30 : 0; p.lb.intensity = ph ? 0 : 30; p.r.material.color.set(ph ? '#ff2a2a' : '#5a1010'); p.b.material.color.set(ph ? '#1a2a5a' : '#2a5bff'); }); }

function showSet(name) { for (const k in SETS) SETS[k].visible = k === name; }
const BGC = {study: '#1a1020', hall: '#1a1612', dining: '#151a24', living: '#1a1424', kitchen: '#2a2a3a', evid: '#141a22', rail: '#2a2240', hotel: '#1c1430', ext: '#2a2250'};

// ================= overlays =================
function dim(a) { oMain.fillStyle = `rgba(5,6,12,${a})`; oMain.fillRect(0, 0, W, H); }
function photo2d(t, d, S, flipAt, front, back) {
  dim(0.55); const k = ease(t / 0.6);
  const flip = flipAt == null ? 0 : Math.min(1, Math.max(0, (t - flipAt) / 0.5)); const sx = Math.abs(Math.cos(flip * Math.PI));
  o.save(); o.translate(OW / 2, 900); o.rotate(0.05); o.scale(sx * (0.9 + 0.1 * k), 0.9 + 0.1 * k);
  o.fillStyle = '#f6f0e2'; rr(-340, -420, 680, 800, 10); o.fill();
  if (flip < 0.5) { const g = o.createLinearGradient(0, -360, 0, 220); g.addColorStop(0, '#87c5ff'); g.addColorStop(1, '#ffd38a'); o.fillStyle = g; o.fillRect(-290, -370, 580, 580); front(); }
  else { o.fillStyle = '#2a2a6a'; o.font = 'italic 64px "DejaVu Serif", serif'; o.textAlign = 'center'; back.split('|').forEach((l, i, a) => o.fillText(l, 0, -20 + (i - (a.length - 1) / 2) * 90)); }
  o.restore();
}
function figure2d(x, y, s, body, hair, skin = '#f0cfae', long = false) {
  o.fillStyle = body; rr(x - 60 * s, y, 120 * s, 190 * s, 30 * s); o.fill();
  o.fillStyle = skin; o.beginPath(); o.arc(x, y - 55 * s, 55 * s, 0, 7); o.fill();
  o.fillStyle = hair; o.beginPath(); o.arc(x, y - 75 * s, 52 * s, Math.PI, 0); o.fill(); if (long) { o.fillRect(x - 55 * s, y - 75 * s, 22 * s, 110 * s); o.fillRect(x + 33 * s, y - 75 * s, 22 * s, 110 * s); }
  o.fillStyle = '#2a2018'; o.fillRect(x - 22 * s, y - 62 * s, 9 * s, 13 * s); o.fillRect(x + 13 * s, y - 62 * s, 9 * s, 13 * s);
}
function note2d(t, text) {
  dim(0.6); const k = ease(t / 0.6);
  o.save(); o.translate(OW / 2, 900 + (1 - k) * 160); o.rotate(-0.06);
  o.fillStyle = '#fff6c9'; rr(-360, -300, 720, 600, 6); o.fill(); o.strokeStyle = 'rgba(120,150,255,0.35)'; o.lineWidth = 3; for (let y = -220; y < 280; y += 70) { o.beginPath(); o.moveTo(-330, y); o.lineTo(330, y); o.stroke(); }
  o.fillStyle = '#1d2a6e'; o.font = 'italic 60px "DejaVu Serif", serif'; o.textAlign = 'center'; text.split('|').forEach((l, i, a) => o.fillText(l, 0, -30 + (i - (a.length - 1) / 2) * 90));
  o.restore();
}
function phone2d(t, caller, sub, talking) {
  dim(0.55); const k = ease(t / 0.5);
  o.save(); o.translate(OW / 2, 900); o.scale(0.9 + 0.1 * k, 0.9 + 0.1 * k);
  o.fillStyle = '#16161c'; rr(-260, -520, 520, 1040, 70); o.fill(); const g = o.createLinearGradient(0, -480, 0, 480); g.addColorStop(0, '#3a2a7a'); g.addColorStop(1, '#0f6b6b'); o.fillStyle = g; rr(-235, -490, 470, 980, 55); o.fill();
  o.fillStyle = '#fff'; o.textAlign = 'center'; o.font = '600 40px Poppins'; o.fillText(talking ? 'Call in progress' : 'Incoming call', 0, -300);
  o.font = '800 62px Poppins'; o.fillText(caller, 0, -200); o.font = '500 36px Poppins'; o.fillStyle = 'rgba(255,255,255,0.8)'; o.fillText(sub, 0, -140);
  for (let i = 0; i < 3; i++) { o.strokeStyle = `rgba(255,255,255,${0.4 - i * 0.12})`; o.lineWidth = 6; o.beginPath(); o.arc(0, 60, 90 + i * 40 + (t * 40 % 40), 0, 7); o.stroke(); }
  o.fillStyle = '#2ecc71'; o.beginPath(); o.arc(0, 60, 80, 0, 7); o.fill(); o.fillStyle = '#fff'; o.font = '800 60px Poppins'; o.fillText('☎', 0, 82);
  o.restore();
}
function waveform2d(t, active) {
  const w = OW * 0.8, h = 360; o.save(); o.translate(OW / 2, 900); o.fillStyle = 'rgba(10,20,30,0.85)'; rr(-w / 2 - 30, -h / 2 - 90, w + 60, h + 180, 30); o.fill();
  o.fillStyle = '#7fffd4'; o.font = '700 38px "DejaVu Sans Mono"'; o.textAlign = 'left'; o.fillText('911 CALL · 23:42 · ENHANCED', -w / 2, -h / 2 - 30);
  for (let i = 0; i < 120; i++) { const x = -w / 2 + i * w / 120; const a = active ? (0.25 + 0.75 * Math.abs(Math.sin(i * 0.7 + t * 9) * Math.sin(i * 0.13 + t * 3))) : 0.05 + 0.04 * Math.abs(Math.sin(i + t * 5)); o.fillStyle = i / 120 < (t % 6) / 6 ? '#2affb4' : '#2a6f5f'; o.fillRect(x, -a * h / 2, w / 120 - 2, a * h); }
  o.restore();
}

// ================= shots =================
const P = V;
const SH = {};
let ACTIVE = null;
const talk = (S, t, ...who) => S.lines.some(l => who.includes(l.spk) && t >= l.s && t <= l.e);
const curSpk = (S, t) => { const l = S.lines.find(l => t >= l.s - 0.15 && t <= l.e + 0.35); return l ? l.spk : null; };
const SPK = {C: CARTER, R: RICHARD, E: EMILY, M: MARGARET, T: THOMAS, DN: DANIEL};
function headY(sp) { return (sp.sit ? (sp.sitH || 0.55) + 1.55 : 2.5) * (sp.P.opt.scale || 1); }
// two-person dialogue: OTS on whoever speaks; narration -> wide
function conv(S, t, d, a, b, wide) {
  const who = curSpk(S, t); const [A, Bb] = who && SPK[who] === b.P ? [b, a] : who && SPK[who] === a.P ? [a, b] : [null, null];
  if (!A) { camMove(wide[0], wide[1], wide[2], wide[3], ease(t / d), wide[4] || 40); return; }
  const dx = Bb.x - A.x, dz = Bb.z - A.z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
  const side = A === a ? 1 : -1, rx = -uz * side, rz = ux * side, drift = (t % 30) * 0.004;
  cam.position.set(A.x + ux * 2.3 + rx * 1.4, headY(A) + 0.1, A.z + uz * 2.3 + rz * 1.4 + drift);
  cam.lookAt(A.x, headY(A) - 0.25, A.z); cam.fov = 40; cam.updateProjectionMatrix();
}
function actor(sp, t, S, extra = {}) { pose(sp.P, {t, x: sp.x, z: sp.z, ry: sp.ry, sit: sp.sit, sitH: sp.sitH, bob: true, blinks: [1.7, 4.3, 7.9, 11.2], talk: S.lines.some(l => SPK[l.spk] === sp.P && t >= l.s && t <= l.e), ...extra}); }

// --- EP1
SH.ext_police = (t, d) => { showSet('ext'); policeLights(t, EXT.pc);
  pose(FIFTH, {t, x: -1.45, z: -15.9, y: 5.35, ry: 0, sc: 0.55}); // silhouette in the upstairs window (hidden in plain sight)
  EXT.wins.forEach(w => { if (Math.abs(w.position.x + 1.45) < 0.1 && w.position.y > 5) w.material.color.set('#ffe9a8'); });
  camMove(P(2, 2.2, 16), P(0.6, 3.4, 4), P(0, 4, -18), P(0, 5.2, -20), ease(t / d), 46); };
function studyBase(t, police = true) { showSet('study'); STUDY.police.intensity = police ? (Math.sin(t * 9) > 0 ? 6 : 0) : 0; STUDY.fireL.intensity = 12 + Math.sin(t * 13) * 2; }
SH.study_body = (t, d) => { studyBase(t);
  pose(VICTORIA, {t, x: 1.9, z: -0.4, ry: Math.PI / 2 + 0.2, lying: true, floorLie: true, closed: true});
  pose(CARTER, {t, x: 3.4, z: 0.6, ry: -Math.PI * 0.7, worry: 0.5, hp: 0.3});
  camMove(P(-1.6, 3.2, 3.6), P(-0.8, 2.8, 2.6), P(2.0, 0.6, -0.4), P(2.2, 0.8, -0.3), ease(t / d), 46); };
SH.study_detail = (t, d) => { studyBase(t);
  pose(CARTER, {t, x: -4.0, z: -0.7, ry: -Math.PI / 2 + 0.5, armR: 1.2, worry: 0.5});
  camMove(P(-2.4, 2.4, 2.4), P(-3.0, 2.25, 1.7), P(-4.8, 1.95, 0.4), P(-4.8, 1.95, 0.4), ease(t / d), 40); };
SH.lineup = (t, d, S) => { showSet('hall');
  const L = [[RICHARD, -1.4, 0.0], [EMILY, -0.45, 0.3], [MARGARET, 0.45, 0.3], [THOMAS, 1.4, 0.0]];
  const l1 = S.lines[1]; let hi = -1; if (l1 && t >= l1.s) { const f = (t - l1.s) / (l1.e - l1.s); hi = f < 0.2 ? 0 : f < 0.42 ? 1 : f < 0.62 ? 2 : 3; }
  L.forEach(([p, x, z], i) => pose(p, {t, x, z, ry: 0, bob: true, worry: 0.3, blinks: [1 + i, 3.5 + i], hy: hi === i ? 0 : (x < 0 ? 0.1 : -0.1)}));
  pose(FIFTH, {t, x: 0.2, z: -11.6, ry: 0});
  const focus = hi >= 0 ? L[hi] : null;
  if (!focus) camMove(P(0, 2.6, 7.5), P(0, 2.5, 6.4), P(0, 2.0, -2), P(0, 2.0, -2), ease(t / d), 42);
  else camMove(P(focus[1] * 0.6, 2.55, 4.8), P(focus[1] * 0.6, 2.55, 4.5), P(focus[1], 2.15, focus[2]), P(focus[1], 2.15, focus[2]), ease((t - l1.s) / (l1.e - l1.s)), 44);
  ACTIVE.post = () => { if (focus) { const names = ['RICHARD · HUSBAND', 'EMILY · DAUGHTER', 'MARGARET · HOUSEKEEPER', 'THOMAS REED · LAWYER']; o.save(); o.font = `800 ${LAND ? 52 : 58}px Montserrat, Poppins`; o.textAlign = 'center'; o.fillStyle = '#ffd23f'; o.lineWidth = 10; o.strokeStyle = '#0b0910'; const y = LAND ? H * 0.16 : 300; o.strokeText(names[hi], W / 2, y); o.fillText(names[hi], W / 2, y); o.restore(); } }; };
function diningScene(t, d, S, rMood = 0.3) { showSet('dining');
  const c = {P: CARTER, x: -1.0, z: 0.0, ry: Math.PI / 2, sit: true}, r = {P: RICHARD, x: 1.0, z: 0.0, ry: -Math.PI / 2, sit: true};
  actor(c, t, S, {worry: 0.2}); actor(r, t, S, {worry: rMood, hp: 0.15});
  conv(S, t, d, c, r, [P(-0.6, 2.7, 4.2), P(-0.3, 2.6, 3.6), P(0, 1.8, 0), P(0, 1.8, 0), 48]); }
SH.dining_richard = (t, d, S) => diningScene(t, d, S, 0.5);
SH.living_emily = (t, d, S) => { showSet('living');
  const c = {P: CARTER, x: 2.6, z: 0.4, ry: -Math.PI / 2 - 0.5, sit: true, sitH: 0.75}, e = {P: EMILY, x: -0.3, z: -1.5, ry: 0.35, sit: true, sitH: 0.62};
  actor(c, t, S); const last = S.lines[S.lines.length - 1]; actor(e, t, S, {worry: last && t > last.s - 1 ? 1 : 0.2, ey: last && t > last.s ? -0.03 : 0});
  conv(S, t, d, c, e, [P(-1.2, 2.8, 3.6), P(-0.8, 2.6, 3.0), P(0.8, 1.6, -0.8), P(0.8, 1.6, -0.8), 42]); };
SH.kitchen_margaret = (t, d, S) => { showSet('kitchen'); KITCHEN.laptop.visible = false;
  const m = {P: MARGARET, x: 0, z: -0.95, ry: 0}, c = {P: CARTER, x: 0.3, z: 1.4, ry: Math.PI};
  actor(m, t, S, {worry: 1, hy: Math.sin(t * 0.7) * 0.15}); actor(c, t, S, {worry: 0.5});
  const who = curSpk(S, t);
  if (who === 'M' || who === null) camMove(P(1.1, 2.5, 1.9), P(1.0, 2.45, 1.6), P(0, 2.2, -0.95), P(0, 2.2, -0.95), ease(t / d), 42);
  else conv(S, t, d, c, m, [P(2.5, 2.6, 2.5), P(2.3, 2.5, 2.2), P(0, 1.8, 0), P(0, 1.8, 0), 40]); };
SH.endcard = (t, d, S) => { showSet('hall');
  pose(FIFTH, {t, x: 0, z: -9 + ease(t / d) * 2, ry: 0});
  camMove(P(0, 2.2, 6), P(0, 2.1, 3.5), P(0, 1.8, -10), P(0, 1.8, -10), ease(t / d), 40);
  ACTIVE.draw2d = (tt, dd, SS) => {
    dim(0.4); const parts = SS.card.split('|'); const a = ease(tt / 0.5);
    const u = LAND ? 0.9 : 1, cy = LAND ? H * 0.40 : 860;
    o.save(); o.globalAlpha = a; o.textAlign = 'center';
    o.font = `800 ${96 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(255,190,90,0.7)'; o.shadowBlur = 40; o.fillText(parts[0], W / 2, cy); o.shadowBlur = 0;
    o.font = `700 ${70 * u}px Poppins`; o.fillStyle = '#ffd23f'; if (parts[1]) o.fillText(parts[1], W / 2, cy + 120 * u);
    o.font = `600 ${54 * u}px Poppins`; o.fillStyle = '#ff7b7b'; if (parts[2]) o.fillText(parts[2], W / 2, cy + 220 * u);
    o.font = `500 ${40 * u}px Poppins`; o.fillStyle = 'rgba(255,240,220,0.85)'; o.fillText('SOMEONE WAS THERE', W / 2, LAND ? H * 0.86 : 1300);
    o.restore(); }; };
// --- EP2
SH.study_photo = (t, d, S) => { studyBase(t, false);
  pose(CARTER, {t, x: 0.4, z: -0.5, ry: Math.PI, armR: 1.1, worry: 0.4, hp: 0.3});
  camMove(P(1.8, 2.5, -3.6), P(1.5, 2.4, -3.3), P(0.4, 1.9, -0.5), P(0.4, 1.9, -0.5), ease(t / d), 42);
  if (t > 1.2) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => photo2d(tt - 1.2, dd, SS, SS.lines[1] ? SS.lines[1].s - 1.4 : null,
    () => { figure2d(-100, -60, 1.25, '#b3263a', '#e0b85a', '#f3d3b8', true); figure2d(110, -80, 1.35, '#2f5a44', '#111', '#d9a57f'); }, 'My other|family.'); } };
SH.richard_confess = (t, d, S) => diningScene(t, d, S, 1.0);
SH.lab_call = (t, d, S) => { showSet('evid'); EVID.scr.material.color.set('#2affb4');
  const c = {P: CARTER, x: 0, z: -1.6, ry: Math.PI, sit: true}; actor(c, t, S, {phoneR: true, worry: 0.5});
  camMove(P(1.4, 2.3, -3.6), P(1.2, 2.3, -3.4), P(0, 1.95, -1.6), P(0, 1.95, -1.6), ease(t / d), 42);
  if (S.lines[1] && t > S.lines[1].s - 0.5 && t < S.lines[1].e + 0.5) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phone2d(tt, 'CITY FORENSIC LAB', '02:04 AM', true); } };
SH.cctv_rear = (t, d, S) => { showSet('ext'); policeLights(0, EXT.pc); EXT.pc.forEach(p => { p.lr.intensity = 0; p.lb.intensity = 0; });
  const l1 = S.lines[1]; const half = l1 ? (l1.s + l1.e) / 2 : d / 2;
  let x, z, ry, vis = true;
  if (!l1 || t < half) { const k = Math.min(1, (t - (l1 ? l1.s : 0)) / 2.2); x = lerp(6.0, 9.5, Math.max(0, k)); z = -13.6; ry = Math.PI / 2; vis = l1 ? t > l1.s - 0.2 && k < 1 : false; }
  else { const k = Math.min(1, (t - half) / 2.2); x = lerp(9.5, 6.0, k); z = -13.6; ry = -Math.PI / 2; vis = k < 0.98; }
  pose(HOODED, {t: t * 1.2, x, z, ry, walk: 1, vis});
  camMove(P(5.4, 4.4, -8.5), P(5.4, 4.4, -8.5), P(9.0, 1.2, -15.5), P(9.0, 1.2, -15.5), 0, 48);
  ACTIVE.post = (tt) => { cctvFilter('CAM 07 · REAR ENTRANCE', tt, 0); o.save(); o.fillStyle = '#ffd23f'; o.font = 'bold 54px "DejaVu Sans Mono"'; o.textAlign = 'right';
    o.fillText(!l1 || tt < half ? '21:18:04' : '22:26:51', W - 50, LAND ? H * 0.2 : 260); o.restore(); }; };
SH.margaret_screen = (t, d, S) => { showSet('kitchen'); KITCHEN.laptop.visible = true;
  pose(MARGARET, {t, x: 0.2, z: -0.9, ry: 0, worry: 1, hp: 0.35, talk: talk(S, t, 'M'), blinks: [1.1]});
  pose(CARTER, {t, x: 1.2, z: -0.4, ry: -Math.PI / 2 - 0.4, worry: 0.6});
  camMove(P(0.9, 2.45, 2.2), P(0.8, 2.45, 1.9), P(0.2, 2.1, -0.9), P(0.2, 2.15, -0.9), ease(t / d), 44); };
SH.railway = (t, d, S) => { showSet('rail');
  const w = ease(t / (S.lines[0] ? S.lines[0].e : d)); pose(CARTER, {t, x: lerp(1.0, 3.6, w), z: lerp(4, -1.2, w), ry: Math.PI * 0.85, walk: w < 1 ? 1 : 0});
  camMove(P(-0.6, 2.6, 7.5), P(1.6, 2.3, 3.2), P(4.6, 1.2, -3), P(4.8, 1.1, -3), ease(t / d), 44);
  if (S.lines[1] && t > S.lines[1].s + 0.6) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => note2d(tt - S.lines[1].s - 0.6, 'She knew|everything.|I had no choice.'); } };
SH.hotel_thomas = (t, d, S) => { showSet('hotel'); HOTEL.neon.color.set('#ff4fd8'); HOTEL.neon2.color.set('#3fd0ff');
  const th = {P: THOMAS, x: 0, z: -1.1, ry: 0, sit: true}, c = {P: CARTER, x: 0, z: 1.1, ry: Math.PI, sit: true};
  actor(th, t, S, {worry: 0.8}); actor(c, t, S, {worry: 0.3});
  conv(S, t, d, c, th, [P(2.6, 2.6, 2.4), P(2.4, 2.5, 2.0), P(0, 1.6, 0), P(0, 1.6, 0), 40]); };
SH.fifth_hint = (t, d) => { showSet('hall'); pose(FIFTH, {t, x: 0.3, z: -11.2, ry: 0});
  camMove(P(0, 2.0, 8), P(0, 2.0, 2), P(0, 1.6, -12), P(0, 1.6, -12), ease(t / d), 40); };
// --- EP3
SH.apartment_daniel = (t, d, S) => { showSet('hotel'); HOTEL.neon.color.set('#3fd0ff'); HOTEL.neon2.color.set('#7dff7a');
  const dn = {P: DANIEL, x: 0, z: -1.1, ry: 0, sit: true}, c = {P: CARTER, x: 0, z: 1.1, ry: Math.PI, sit: true};
  actor(dn, t, S, {worry: 0.1, smile: !talk(S, t, 'DN')}); actor(c, t, S, {worry: 0.4});
  conv(S, t, d, c, dn, [P(2.6, 2.6, 2.4), P(2.4, 2.5, 2.0), P(0, 1.6, 0), P(0, 1.6, 0), 40]); };
SH.kitchen_tea = (t, d, S) => { showSet('kitchen'); KITCHEN.laptop.visible = false;
  const m = {P: MARGARET, x: -3.3, z: 2.2, ry: Math.PI / 2, sit: true}, c = {P: CARTER, x: -1.9, z: 2.2, ry: -Math.PI / 2, sit: true};
  actor(m, t, S, {worry: 0.8}); actor(c, t, S, {worry: 0.5});
  conv(S, t, d, c, m, [P(-2.6, 2.8, 5.4), P(-2.6, 2.6, 4.6), P(-2.6, 1.6, 2.2), P(-2.6, 1.6, 2.2), 40]); };
SH.evidence_audio = (t, d, S) => { showSet('evid');
  const c = {P: CARTER, x: 0, z: -1.6, ry: Math.PI, sit: true}; actor(c, t, S, {worry: 0.6, hp: 0.1});
  camMove(P(-1.4, 2.6, 0.6), P(-1.0, 2.4, 0.0), P(0, 1.6, -2.9), P(0, 1.6, -2.9), ease(t / d), 40);
  ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => waveform2d(tt, talk(SS, tt, 'EP')); };
SH.emily_confess = (t, d, S) => { showSet('evid'); EVID.scr.material.color.set('#123');
  const e = {P: EMILY, x: 0, z: -1.6, ry: Math.PI, sit: true}; pose(EMILY, {t, x: 0, z: 0.2, ry: Math.PI, sit: true, worry: 1, talk: talk(S, t, 'E'), blinks: [1.5, 5]});
  pose(CARTER, {t, x: 1.4, z: -1.0, ry: -Math.PI * 0.75, worry: 0.6});
  camMove(P(-0.7, 2.3, -2.6), P(-0.6, 2.3, -2.3), P(0, 1.95, 0.2), P(0, 1.95, 0.2), ease(t / d), 44); };
SH.hotel_empty = (t, d, S) => { showSet('hotel'); HOTEL.neon.color.set('#ff4fd8'); HOTEL.neon2.color.set('#3fd0ff');
  camMove(P(0, 2.2, 4.6), P(0.6, 2.0, 2.4), P(0, 1.2, -2), P(0, 1.1, -2), ease(t / d), 42);
  if (S.lines[1] && t > S.lines[1].s - 0.3) { const t0 = S.lines[1].s - 0.3; ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => photo2d(tt - t0, dd, SS, 2.8,
    () => { figure2d(-200, -40, 0.85, '#b3263a', '#e0b85a', '#f3d3b8', true); figure2d(-70, -20, 0.8, '#2c3e66', '#c9c9c9', '#ecc9ad'); figure2d(60, -30, 0.85, '#25b3a0', '#8a3b22', '#f3d0b0', true); figure2d(190, -50, 0.9, '#2f5a44', '#111', '#d9a57f'); },
    'One of us|was never meant|to be here.'); } };
SH.cctv_hall = (t, d, S) => { showSet('hall');
  const n = Math.min(5, 1 + Math.floor(t / (d / 5.5)));
  const ppl = [RICHARD, EMILY, MARGARET, THOMAS];
  ppl.forEach((p, i) => pose(p, {t: t * 1.3, x: (i % 2 ? 0.5 : -0.5), z: 2 - i * 2.2 - (t * 0.3), ry: Math.PI, walk: 1, vis: i < n}));
  pose(FIFTH, {t, x: 0.6, z: -11.4, ry: 0, vis: true});
  camMove(P(1.8, 3.3, 6), P(1.8, 3.3, 6), P(-0.2, 0.6, -6), P(-0.2, 0.6, -6), 0, 56);
  ACTIVE.post = (tt) => { cctvFilter('CAM 02 · STUDY CORRIDOR', tt, 0); o.save(); o.font = `800 ${LAND ? 70 : 90}px Montserrat, Poppins`; o.textAlign = 'right'; o.fillStyle = n >= 5 ? '#ff4d4d' : '#ffd23f'; o.fillText(`PERSONS: ${n}`, W - 50, LAND ? H * 0.2 : 300); o.restore(); }; };
SH.fifth = (t, d, S) => { showSet('hall');
  const k = ease(t / d); pose(FIFTH, {t, x: 0, z: -9.5, ry: 0});
  camMove(P(0, 2.2, 6), P(0, 2.3, -4.5), P(0, 2.2, -10), P(0, 2.4, -10), k, lerp(42, 30, k)); };
// thumbnail character pass: characters only on green
SH.thumbchar = (t, d, S, spec) => { for (const k in SETS) SETS[k].visible = false; };
