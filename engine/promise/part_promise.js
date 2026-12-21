
// ================= THE LAST PROMISE YOU MADE: people =================
const DANIEL = person({top: '#f2c94c', pants: '#3a4560', hair: 'short', hairColor: '#4a2e1c', skin: '#efc49c'});
const DANIEL2 = person({top: '#f4f4f4', coat: '#2a3140', pants: '#2a2f40', hair: 'short', hairColor: '#3a2416', skin: '#efc49c'});
const EMMA = person({top: '#ef6a96', skirt: '#3a4a8a', hair: 'long', hairColor: '#6a3a22', skin: '#f6d6bb'});
const EMMA2 = person({top: '#f4f0e8', coat: '#2fa8b8', pants: '#3a3f55', hair: 'long', hairColor: '#6a3a22', skin: '#f6d6bb'});
const MICHAEL = person({top: '#d8e4f0', coat: '#3a5a9a', pants: '#2a2f40', glasses: true, hair: 'short', hairColor: '#2a1e18', skin: '#e3b48c'});
const DOCTOR = person({top: '#7fd8ff', coat: '#f4f4f4', pants: '#3a4a6a', glasses: true, hair: 'short', hairColor: '#2a1e18', skin: '#e3b48c'});
const LILY = person({top: '#ffd23f', skirt: '#ef6a96', hair: 'long', hairColor: '#6a3a22', skin: '#f6d6bb', scale: 0.55});
const MOTHER = person({top: '#b48ac8', gown: true, hair: 'long', hairColor: '#c8c4c0', skin: '#efcfb4'});
const SHOPK = person({top: '#a0522d', pants: '#3a3028', glasses: true, hair: 'short', hairColor: '#b8b4b0', skin: '#e8c09a'});
const NEIGH = person({top: '#e87a5a', skirt: '#5a4a7a', hair: 'long', hairColor: '#d8d4d0', skin: '#efcfb4'});
const FIGURE = person({top: '#141218', pants: '#141218', skin: '#141218', hood: true, faceless: true, shoe: '#0c0b0f', shadow: false});
const glowW = new THREE.PointLight('#a9c4ff', 0, 3.5, 2); scene.add(glowW);
const PEOPLE = [DANIEL, DANIEL2, EMMA, EMMA2, MICHAEL, DOCTOR, LILY, MOTHER, SHOPK, NEIGH, FIGURE];
const CHARMAP = {DANIEL, DANIEL2, EMMA, EMMA2, MICHAEL, DOCTOR, LILY, MOTHER, SHOPK, NEIGH, FIGURE};
let BG_OVR = null;

const books = texCanvas(256, 256, (x, w, h) => { x.fillStyle = '#5a3420'; x.fillRect(0, 0, w, h); const cols = ['#c0392b', '#2f8fe0', '#f2c94c', '#27ae60', '#8e44ad', '#e67e22', '#ef6a96', '#1abc9c', '#f4f0e8'];
  for (let r = 0; r < 4; r++) { let xx = 4; while (xx < 250) { const bw = 8 + ((xx * 7 + r * 13) % 10), bh = 44 + ((xx * 3 + r) % 14); x.fillStyle = cols[(xx + r * 3) % cols.length]; x.fillRect(xx, r * 64 + 62 - bh, bw - 1, bh); xx += bw; } x.fillStyle = '#3a2214'; x.fillRect(0, r * 64 + 60, w, 4); } }, [3, 1]);
const brick = texCanvas(128, 128, (x, w, h) => { x.fillStyle = '#c0634a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#e8d8c8'; x.lineWidth = 3; for (let r = 0; r < 8; r++) { x.beginPath(); x.moveTo(0, r * 16); x.lineTo(w, r * 16); x.stroke(); for (let c = 0; c < 4; c++) { const xx = c * 32 + (r % 2) * 16; x.beginPath(); x.moveTo(xx, r * 16); x.lineTo(xx, r * 16 + 16); x.stroke(); } } }, [6, 3]);
const wallp = (a, b) => texCanvas(128, 128, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(16 + i * 32, 16 + j * 32, 5, 0, 7); x.fill(); } }, [4, 2]);
const waterT = texCanvas(256, 256, (x, w, h) => { x.fillStyle = '#2a4a8a'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,210,140,0.35)'; x.lineWidth = 3; for (let i = 0; i < 16; i++) { const y = (i * 37) % 256, a = (i * 71) % 256; x.beginPath(); x.moveTo(a, y); x.lineTo(a + 30, y); x.stroke(); } }, [30, 30]);
function lampPost(g, x, z, col = '#ffd38a', inten = 14) { g.add(sh(at(cyl(0.07, 0.1, 3.6, M('#2a2a35')), x, 1.8, z))); g.add(at(sph(0.22, B(col)), x, 3.7, z)); return lampLight(g, x, 3.4, z, col, inten, 8); }
function treeR(g, x, z, s = 1, col = '#3cbf5a') { g.add(sh(at(cyl(0.15 * s, 0.22 * s, 2.4 * s, M('#7a4a2a'), 7), x, 1.2 * s, z))); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3 * s, 0), new THREE.MeshLambertMaterial({color: col, flatShading: true})); c.position.set(x, 3.0 * s, z); g.add(sh(c)); }
function carObj(col) { const c = new THREE.Group(); c.add(sh(at(box(1.9, 0.6, 4.2, M(col)), 0, 0.65, 0))); c.add(sh(at(box(1.7, 0.6, 2.2, M(col)), 0, 1.25, -0.2))); c.add(at(box(1.72, 0.45, 2.0, B('#9fd0ff')), 0, 1.27, -0.2));
  for (const [x, z] of [[-0.95, 1.4], [0.95, 1.4], [-0.95, -1.4], [0.95, -1.4]]) { const w = cyl(0.36, 0.36, 0.25, M('#111'), 18); w.rotation.z = Math.PI / 2; w.position.set(x, 0.36, z); c.add(w); } return c; }
function shelf(g, x, z, ry, w = 3) { const s = new THREE.Group(); s.add(sh(at(box(w, 2.8, 0.5, M('#6a4026')), 0, 1.4, 0))); const f = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.2, 2.5), new THREE.MeshLambertMaterial({map: books})); f.position.set(0, 1.45, 0.26); s.add(f); s.position.set(x, 0, z); s.rotation.y = ry; g.add(s); }
function sun(g, p, col = '#fff0d0', inten = 1.4) { const s = new THREE.DirectionalLight(col, inten); s.position.set(...p); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); Object.assign(s.shadow.camera, {left: -15, right: 15, top: 15, bottom: -15}); g.add(s); return s; }

// ---- BOOKSHOP
const SHOP = newSet('bookshop');
{ const g = SHOP; room(g, 9, 8, 3.2, new THREE.MeshLambertMaterial({map: wallp('#f2d8a8', '#e8c890')}), new THREE.MeshLambertMaterial({map: planks}), '#f4ecd8');
  shelf(g, -2.4, -3.7, 0); shelf(g, 1.0, -3.7, 0); shelf(g, -4.2, -0.6, Math.PI / 2, 3.6); shelf(g, 4.2, 0.4, -Math.PI / 2, 3.6);
  g.add(sh(at(box(2.4, 1.0, 0.8, M('#8a4a2a')), 2.6, 0.5, -1.6))); g.add(at(box(2.5, 0.06, 0.9, M('#c9a26a')), 2.6, 1.02, -1.6)); g.add(at(box(0.4, 0.3, 0.3, M('#2a2a35')), 3.2, 1.2, -1.6));
  for (let i = 0; i < 5; i++) g.add(at(box(0.3, 0.06, 0.22, M(['#c0392b', '#2f8fe0', '#f2c94c', '#8e44ad', '#1abc9c'][i])), 2.0 + i * 0.05, 1.08 + i * 0.06, -1.5));
  g.add(sh(at(box(1.6, 0.8, 1.0, M('#a0522d')), -0.8, 0.4, 0.8))); for (let i = 0; i < 8; i++) g.add(at(box(0.32, 0.08, 0.24, M(['#ef6a96', '#2f8fe0', '#f2c94c', '#27ae60'][i % 4])), -1.3 + (i % 4) * 0.36, 0.84, 0.6 + Math.floor(i / 4) * 0.4));
  win(g, 1.8, 1.8, 3.88, Math.PI, skyWin('#ffd8a8', '#ffeed8', true), 2.6, 1.6);
  lampLight(g, 0, 2.9, 0, '#ffd8a0', 22, 10); lampLight(g, 2.6, 2.2, -1.6, '#ffcf8a', 10, 5); g.add(new THREE.HemisphereLight('#fff4e0', '#5a3a20', 1.0)); keyLight(g, [1.4, 3.0, 2.6], [0, 0.8, -1.4]);
}
// ---- RIVERSIDE at sunset
const RIV = newSet('river');
{ const g = RIV; floor(g, 60, 8, M('#d8c8b0')); g.children[g.children.length - 1].position.z = 2;
  const w = new THREE.Mesh(new THREE.PlaneGeometry(200, 80), new THREE.MeshLambertMaterial({map: waterT})); w.rotation.x = -Math.PI / 2; w.position.set(0, -0.8, -42); g.add(w);
  g.add(at(box(60, 0.8, 0.3, M('#a8a098')), 0, -0.4, -2.1)); for (let i = -14; i <= 14; i++) g.add(at(cyl(0.04, 0.04, 1.0, M('#2a2a35')), i * 2, 0.5, -1.95)); g.add(at(box(60, 0.06, 0.06, M('#2a2a35')), 0, 1.0, -1.95));
  for (const x of [-8, 0, 8]) RIV['L' + x] = lampPost(g, x, -1.4, '#ffd38a', 16);
  const sky = texCanvas(64, 64, (x, ww, hh) => { const gr = x.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, '#ff9ac0'); gr.addColorStop(1, '#2a1a4a'); x.fillStyle = gr; x.fillRect(0, 0, ww, hh); });
  for (let i = 0; i < 14; i++) { const hgt = 4 + (i * 37) % 9; g.add(at(box(4 + (i % 3), hgt, 3, M(['#4a3a6a', '#5a4a7a', '#3a2a5a'][i % 3])), -40 + i * 6.2, hgt / 2 - 0.8, -70)); }
  const br = new THREE.Group(); br.add(at(box(70, 1.2, 4, M('#8a6a5a')), 0, 6, 0)); for (const x of [-20, 0, 20]) br.add(at(box(3, 7, 4, M('#8a6a5a')), x, 2.5, 0)); br.position.set(10, 0, -45); g.add(br);
  const bn = new THREE.Group(); bn.add(sh(at(box(2.2, 0.1, 0.6, M('#8a5a3a')), 0, 0.5, 0))); bn.add(sh(at(box(2.2, 0.6, 0.1, M('#8a5a3a')), 0, 0.85, 0.3))); for (const x of [-1, 1]) bn.add(at(box(0.1, 0.5, 0.6, M('#2a2a35')), x, 0.25, 0)); bn.position.set(3, 0, 1.2); bn.rotation.y = Math.PI; g.add(bn);
  RIV.hemi = new THREE.HemisphereLight('#ffc8d8', '#4a3a6a', 0.95); g.add(RIV.hemi); sun(g, [-20, 8, -30], '#ffb08a', 1.2);
}
// ---- STATION platform at night
const STN = newSet('station');
{ const g = STN; floor(g, 40, 6, M('#c8c4bc')); g.children[g.children.length - 1].position.z = 1; g.add(at(box(40, 0.1, 0.3, M('#ffd23f')), 0, 0.01, -1.85));
  g.add(at(box(40, 1.2, 4, M('#4a4a55')), 0, -0.6, -4)); for (const z of [-3.2, -4.6]) g.add(at(box(40, 0.1, 0.12, M('#8a8a95')), 0, 0.05, z));
  STN.train = new THREE.Group(); STN.train.add(sh(at(box(30, 2.8, 2.8, M('#e8e8f0')), 0, 1.4, 0))); STN.train.add(at(box(30.1, 0.5, 2.82, M('#c0392b')), 0, 0.6, 0));
  for (let i = -6; i <= 6; i++) STN.train.add(at(box(1.2, 0.8, 2.84, B('#ffe8b0')), i * 2.2, 1.9, 0)); STN.train.add(at(box(1.0, 2.0, 2.86, M('#2a3140')), 1.1, 1.1, 0)); STN.train.position.set(0, 0, -3.9); g.add(STN.train);
  for (let i = -3; i <= 3; i++) { g.add(sh(at(cyl(0.15, 0.15, 4, M('#2a3140')), i * 5, 2, 2.6))); } g.add(at(box(40, 0.3, 6, M('#3a4050')), 0, 4.1, 0.5));
  const clk = textTex('11:52', 128, 64, '#1a1a22', '#ffd23f', 'bold 40px monospace'); const cp = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.6), new THREE.MeshBasicMaterial({map: clk})); cp.position.set(-2.5, 3.3, 2.45); cp.rotation.y = Math.PI; g.add(cp);
  for (let i = -3; i <= 3; i++) lampLight(g, i * 5, 3.7, 0.5, '#ffe0b0', 12, 8); g.add(new THREE.HemisphereLight('#c8d0ff', '#2a2430', 0.75));
}
// ---- generic flat (Emma's flat / Daniel's apartment / family home)
const FLAT = newSet('flat');
{ const g = FLAT; room(g, 8, 7, 3.0, FLAT.wallM = new THREE.MeshLambertMaterial({map: wallp('#f8d8c8', '#f0c4b0')}), new THREE.MeshLambertMaterial({map: planks}), '#f8f0e8');
  sofa(g, 0, 0.8, Math.PI, '#ef6a96'); FLAT.sofaCol = g.children[g.children.length - 1]; g.add(sh(at(box(1.2, 0.4, 0.6, M('#8a5a3a')), 0, 0.2, -0.4))); FLAT.ph = phoneObj(); FLAT.ph.position.set(0.3, 0.41, -0.4); g.add(FLAT.ph);
  win(g, 2.4, 1.8, -3.38, 0, skyWin('#3a3a7a', '#8a6aa8', true), 2.2, 1.5); plant(g, 3.4, -2.8); painting(g, -2.0, 1.9, -3.4, 0, 1.4, 1.0, ['#ffd23f', '#ef6a96', '#2f8fe0']);
  FLAT.suit = new THREE.Group(); FLAT.suit.add(at(box(1.2, 0.3, 0.8, M('#8a4a2a')), 0, 0.15, 0)); const lid = box(1.2, 0.08, 0.8, M('#8a4a2a')); lid.position.set(0, 0.55, -0.4); lid.rotation.x = -1.2; FLAT.suit.add(lid);
  for (let i = 0; i < 18; i++) FLAT.suit.add(at(box(0.32, 0.02, 0.2, M(i % 3 ? '#fff6dd' : '#f4e8c8')), -0.4 + (i % 4) * 0.27, 0.31 + Math.floor(i / 4) * 0.02, -0.2 + (i % 3) * 0.2)); FLAT.suit.position.set(-1.8, 0, 0.6); g.add(FLAT.suit);
  FLAT.radio = at(box(0.5, 0.3, 0.25, M('#c0392b')), 1.8, 0.95, -3.0); g.add(FLAT.radio); g.add(sh(at(box(1.2, 0.8, 0.5, M('#a0522d')), 1.8, 0.4, -3.0)));
  FLAT.lamp = lampLight(g, -2.8, 1.6, 1.8, '#ffcf8a', 14, 8); g.add(at(cyl(0.2, 0.3, 0.4, B('#ffd38a')), -3.0, 1.5, 2.2)); g.add(at(cyl(0.03, 0.03, 1.3, M('#333')), -3.0, 0.65, 2.2));
  FLAT.hemi = new THREE.HemisphereLight('#fff0e0', '#4a3a40', 0.95); g.add(FLAT.hemi); keyLight(g, [1.4, 2.8, 2.6], [0, 0.6, -0.6], 45);
}
function flatMood(m) { // emma | daniel | family
  const cfg = {emma: ['#f8d8c8', '#f0c4b0', '#ef6a96'], daniel: ['#c8d8e8', '#b0c4d8', '#2f4f8a'], family: ['#fff0c0', '#f8e0a0', '#f2a93c']}[m];
  FLAT.wallM.map = wallp(cfg[0], cfg[1]); FLAT.sofaCol.children.forEach(c => c.material && c.material.color && c.material.color.set(cfg[2])); FLAT.suit.visible = m === 'daniel'; FLAT.radio.visible = m === 'family'; }
// ---- HOSPITAL room
const HOS = newSet('hospital');
{ const g = HOS; room(g, 8, 7, 3.0, new THREE.MeshLambertMaterial({map: paint('#bfe8e0')}), new THREE.MeshLambertMaterial({map: tiles('#e8ecf0', '#d8dce0')}), '#f4f8f8');
  const bd = new THREE.Group(); bd.add(sh(at(box(1.2, 0.55, 2.2, M('#e8ecf0')), 0, 0.5, 0))); bd.add(at(box(1.15, 0.15, 2.1, M('#b8d8f0')), 0, 0.85, 0.1)); bd.add(at(box(1.2, 0.8, 0.08, M('#9aa8b8')), 0, 1.0, -1.1)); bd.add(at(box(0.7, 0.15, 0.4, M('#ffffff')), 0, 0.95, -0.8)); bd.position.set(-1.2, 0, -1.2); g.add(bd);
  g.add(at(box(0.6, 0.45, 0.1, M('#1a1a22')), 0.2, 1.6, -3.38)); g.add(at(box(0.5, 0.35, 0.11, B('#3ddc84')), 0.2, 1.6, -3.36)); win(g, 2.4, 1.8, -3.38, 0, skyWin('#7fd8ff', '#d8f4ff', true), 2.0, 1.4);
  g.add(at(cyl(0.3, 0.3, 0.5, M('#f2c94c')), 2.6, 1.0, -2.6)); for (let i = 0; i < 5; i++) g.add(at(sph(0.12, M(['#ef6a96', '#ffd23f', '#ff8a5a'][i % 3])), 2.5 + (i % 3) * 0.1, 1.35, -2.6 + (i % 2) * 0.1)); g.add(sh(at(box(0.8, 0.8, 0.6, M('#d8d0c0')), 2.6, 0.4, -2.6)));
  chair(g, 0.4, 0.2, -Math.PI / 2, '#2f8fe0'); g.add(new THREE.HemisphereLight('#f4fff8', '#5a6a68', 1.05)); keyLight(g, [1.4, 2.8, 2.4], [-0.6, 0.6, -1]);
}
// ---- WEDDING garden
const WED = newSet('wedding');
{ const g = WED; floor(g, 60, 60, M('#5ac86a')); const arch = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.12, 8, 24, Math.PI), M('#f4f4f4')); arch.position.set(0, 1.4, -2); g.add(arch); for (const x of [-1.6, 1.6]) g.add(at(cyl(0.12, 0.12, 1.4, M('#f4f4f4')), x, 0.7, -2));
  for (let i = 0; i < 24; i++) { const a = i / 23 * Math.PI; g.add(at(sph(0.16, M(['#ef6a96', '#ffd23f', '#ffffff', '#ff8a5a'][i % 4])), Math.cos(a) * 1.6, 1.4 + Math.sin(a) * 1.6, -2)); }
  for (let i = 0; i < 6; i++) { chair(g, -2.5 + (i % 3) * 0.9 - (i > 2 ? 0 : 0), 2.2 + Math.floor(i / 3) * 1.0, Math.PI, '#f4f4f4'); chair(g, 1.0 + (i % 3) * 0.9, 2.2 + Math.floor(i / 3) * 1.0, Math.PI, '#f4f4f4'); }
  for (let i = 0; i < 10; i++) treeR(g, -14 + i * 3.2, -9 - (i % 2) * 2, 1.2, ['#3cbf5a', '#2fa84f', '#5ad06a'][i % 3]);
  g.add(new THREE.HemisphereLight('#ffffff', '#5a8a5a', 1.2)); sun(g, [-10, 18, 10]);
}
// ---- STREET (London, day): bookshop front, car
const STR = newSet('street');
{ const g = STR; floor(g, 80, 40, M('#5a5f6a')); const pv = new THREE.Mesh(new THREE.PlaneGeometry(80, 5), M('#cfc8bc')); pv.rotation.x = -Math.PI / 2; pv.position.set(0, 0.03, -4.5); g.add(pv); const pv2 = pv.clone(); pv2.position.z = 7.5; g.add(pv2);
  const shops = [['#2f8fe0', 'BOOKS'], ['#ef6a96', 'CAFÉ'], ['#f2c94c', 'FLOWERS'], ['#27ae60', 'BAKERY'], ['#8e44ad', 'MUSIC']];
  shops.forEach(([c, t], i) => { const x = -12 + i * 6; g.add(sh(at(box(6, 7, 2, new THREE.MeshLambertMaterial({map: brick})), x, 3.5, -8))); g.add(at(box(5, 1.0, 0.2, M(c)), x, 3.4, -6.9)); const tt = textTex(t, 256, 64, c, '#ffffff', 'bold 40px sans-serif'); const p = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.75), new THREE.MeshBasicMaterial({map: tt})); p.position.set(x, 3.4, -6.78); g.add(p); g.add(at(box(3.6, 2.2, 0.1, B('#ffe8c0')), x, 1.5, -6.95)); });
  for (const x of [-15, -6, 3, 12]) STR['l' + x] = lampPost(g, x, -2.6, '#ffe0a0', 0); for (const x of [-10, 0, 10]) treeR(g, x, 9.5, 1.2);
  for (let i = 0; i < 6; i++) g.add(sh(at(box(6, 6 + (i % 3), 2, M(['#e8c8a8', '#d8b8c8', '#c8d8e8'][i % 3])), -15 + i * 6, 3, 11)));
  STR.car = carObj('#3a5a9a'); STR.car.rotation.y = Math.PI / 2; STR.car.position.set(14, 0, 0.6); g.add(STR.car);
  STR.hemi = new THREE.HemisphereLight('#eaf6ff', '#6a6058', 1.15); g.add(STR.hemi); STR.sun = sun(g, [-12, 20, 12]);
}
// ---- CAFÉ by the river
const CAF = newSet('cafe');
{ const g = CAF; room(g, 9, 8, 3.2, new THREE.MeshLambertMaterial({map: wallp('#f8e8c8', '#f0d8b0')}), new THREE.MeshLambertMaterial({map: tiles('#c87a5a', '#b86a4a')}), '#f4ecd8');
  win(g, -1.2, 1.7, -3.88, 0, skyWin('#ff9ac0', '#ffd8a8', true), 3.6, 1.8);
  function tbl(x, z) { g.add(sh(at(cyl(0.55, 0.55, 0.05, M('#f4f0e8'), 20), x, 0.95, z))); g.add(at(cyl(0.06, 0.06, 0.95, M('#2a2a35')), x, 0.47, z)); }
  tbl(0, -1.4); tbl(-3, 0.8); tbl(2.8, 0.8); chair(g, -0.9, -1.4, Math.PI / 2, '#ef6a96'); chair(g, 0.9, -1.4, -Math.PI / 2, '#2f8fe0');
  CAF.box = new THREE.Group(); CAF.box.add(at(box(0.45, 0.2, 0.35, M('#c9a26a')), 0, 0, 0)); for (let i = 0; i < 4; i++) CAF.box.add(at(box(0.38, 0.02, 0.24, M('#fff6dd')), 0, 0.11 + i * 0.02, 0)); CAF.box.position.set(0, 1.08, -1.4); g.add(CAF.box);
  for (const x of [-0.25, 0.25]) g.add(at(cyl(0.07, 0.06, 0.12, M('#f4f4f4')), x, 1.04, -1.2));
  for (const x of [-3, 0, 3]) { g.add(at(sph(0.2, B('#ffd38a')), x, 2.7, -0.5)); lampLight(g, x, 2.6, -0.5, '#ffcf8a', 9, 6); }
  g.add(sh(at(box(2.4, 1.1, 0.7, M('#8a5a3a')), 3.2, 0.55, -3.3))); g.add(new THREE.HemisphereLight('#fff0e0', '#5a3a30', 0.95)); keyLight(g, [1.4, 3.0, 2.6], [0, 0.8, -1.4], 45);
}
// ---- STAGE (concert)
const STG = newSet('stage');
{ const g = STG; floor(g, 30, 30, M('#1a1a24')); g.add(sh(at(box(10, 0.8, 5, M('#3a2a20')), 0, 0.4, -2))); g.add(at(box(12, 7, 0.3, M('#5a1a3a')), 0, 3.5, -4.6));
  const pn = new THREE.Group(); pn.add(sh(at(box(1.6, 0.9, 0.7, M('#111')), 0, 0.45, 0))); pn.add(at(box(1.5, 0.05, 0.25, M('#f4f4f4')), 0, 0.92, 0.25)); const lid = box(1.6, 0.05, 1.6, M('#111')); lid.position.set(0, 1.2, -0.4); lid.rotation.x = -0.5; pn.add(lid);
  pn.position.set(0.3, 0.8, -2.2); g.add(pn); STG.stool = at(box(0.5, 0.5, 0.4, M('#2a2a35')), 0.3, 1.05, -1.3); g.add(STG.stool);
  for (let i = 0; i < 18; i++) { const h = at(sph(0.32, M('#0c0c12')), -6 + (i % 9) * 1.5, 0.9 + Math.floor(i / 9) * 0.1, 3.5 + Math.floor(i / 9) * 1.4); g.add(h); }
  STG.spot = new THREE.SpotLight('#ffe0b0', 120, 16, 0.35, 0.5, 1.4); STG.spot.position.set(0, 7, 2); STG.spot.target.position.set(0.3, 1, -1.8); g.add(STG.spot); g.add(STG.spot.target);
  for (const [x, c] of [[-4, '#ef6a96'], [4, '#2f8fe0']]) lampLight(g, x, 4, -3, c, 20, 9); g.add(new THREE.HemisphereLight('#8a7aaa', '#1a1a20', 0.85));
}
// ---- STUDIO overseas
const STU = newSet('studio');
{ const g = STU; room(g, 8, 7, 3.0, new THREE.MeshLambertMaterial({map: wallp('#3a3a6a', '#4a4a7a')}), new THREE.MeshLambertMaterial({map: tiles('#4a4a55', '#3a3a45')}), '#2a2a35');
  g.add(sh(at(box(3.0, 0.9, 1.0, M('#2a2a35')), 0, 0.45, -2.4))); g.add(at(box(2.8, 0.06, 0.9, M('#5a5a6a')), 0, 0.93, -2.3)); for (let i = 0; i < 24; i++) g.add(at(box(0.05, 0.05, 0.05, B(['#ff5f78', '#7fd8ff', '#ffd23f'][i % 3])), -1.2 + (i % 12) * 0.22, 0.98, -2.5 + Math.floor(i / 12) * 0.3));
  for (const x of [-1.6, 1.6]) g.add(sh(at(box(0.5, 0.8, 0.5, M('#111')), x, 1.4, -2.9))); g.add(at(box(1.4, 0.8, 0.05, B('#5a7ab0')), 0, 1.6, -3.3));
  chair(g, 0, -1.4, 0, '#1a1a22'); lampLight(g, 0, 2.6, -1.4, '#c8a0ff', 14, 7); g.add(new THREE.HemisphereLight('#a8a0d8', '#1a1a28', 0.7));
}
function showSet(name) { for (const k in SETS) SETS[k].visible = k === name; }
const BGC = {bookshop: '#1a1410', river: '#ff9ac0', station: '#14182a', flat: '#1a1410', hospital: '#1a1410', wedding: '#9fdcff', street: '#9fdcff', cafe: '#1a1410', stage: '#08080c', studio: '#1a1410'};
