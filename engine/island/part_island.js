
// ================= THE ISLAND THAT WASN'T ON ANY MAP: people =================
const DANIEL = person({top: '#e8742c', pants: '#3a4560', hair: 'short', hairColor: '#4a2e1c', skin: '#efc49c'});
const JAMES = person({top: '#f4f4f4', coat: '#1f3a5f', pants: '#1f2a40', hat: '#f2f2f2', hair: 'short', hairColor: '#9a9a9a', skin: '#e3b48c'});
const SARAH = person({top: '#2f8fe0', pants: '#e8dcc0', hair: 'long', hairColor: '#8a3a1c', skin: '#f6d6bb'});
const MARCUS = person({top: '#d63a3a', pants: '#2a2a35', glasses: true, hair: 'short', hairColor: '#141010', skin: '#a8724a'});
const EMILY = person({top: '#f28ab0', pants: '#5a6aa8', hair: 'long', hairColor: '#f0cf6a', skin: '#f6d9c4'});
const MICHAEL = person({top: '#8a7a5e', pants: '#4a4030', hair: 'long', hairColor: '#8f8a84', skin: '#e9e4dc', shoe: '#2a2018'});
const FATHER = person({top: '#cdb98a', pants: '#5a4a35', glasses: true, hair: 'short', hairColor: '#3a2a1c', skin: '#efc49c'});
const BOY = person({top: '#e8742c', pants: '#3a4560', hair: 'short', hairColor: '#4a2e1c', skin: '#efc49c', scale: 0.56});
const INVEST = person({top: '#f4f4f4', coat: '#2a3140', pants: '#2a3140', tie: '#8a1f2b', hair: 'short', hairColor: '#2a1e18', skin: '#d9a77c'});
const FIGURE = person({top: '#141218', pants: '#141218', skin: '#141218', hood: true, faceless: true, shoe: '#0c0b0f', shadow: false});
// the five on the boat in the last chapter
const D2 = [person(DANIEL.opt), person(JAMES.opt), person(SARAH.opt), person(MARCUS.opt), person(EMILY.opt)];
const glowW = new THREE.PointLight('#a9c4ff', 0, 3.5, 2); scene.add(glowW);
const PEOPLE = [DANIEL, JAMES, SARAH, MARCUS, EMILY, MICHAEL, FATHER, BOY, INVEST, FIGURE, ...D2];
const CHARMAP = {DANIEL, JAMES, SARAH, MARCUS, EMILY, MICHAEL, FATHER, BOY, INVEST, FIGURE};

const waterTex = texCanvas(256, 256, (x, w, h) => { x.fillStyle = '#1e8fcf'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,0.35)'; x.lineWidth = 3; for (let i = 0; i < 14; i++) { const y = (i * 37) % 256, a = (i * 71) % 256; x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo(a + 18, y - 6, a + 36, y); x.stroke(); } }, [40, 40]);
const nightWater = texCanvas(256, 256, (x, w, h) => { x.fillStyle = '#0e2a44'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(160,200,255,0.18)'; x.lineWidth = 3; for (let i = 0; i < 14; i++) { const y = (i * 37) % 256, a = (i * 71) % 256; x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo(a + 18, y - 6, a + 36, y); x.stroke(); } }, [40, 40]);
const sandTex = texCanvas(128, 128, (x, w, h) => { x.fillStyle = '#f3dca0'; x.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { x.fillStyle = i % 2 ? 'rgba(200,160,90,0.35)' : 'rgba(255,245,210,0.5)'; x.fillRect((i * 53) % 128, (i * 97) % 128, 2, 2); } }, [10, 10]);
const grassTex = texCanvas(128, 128, (x, w, h) => { x.fillStyle = '#4cb85c'; x.fillRect(0, 0, w, h); for (let i = 0; i < 200; i++) { x.fillStyle = i % 2 ? '#3fa44f' : '#62c96a'; x.fillRect((i * 53) % 128, (i * 97) % 128, 3, 6); } }, [14, 14]);
const concrete = (a, b) => texCanvas(128, 128, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; for (let i = 0; i < 60; i++) x.fillRect((i * 53) % 128, (i * 97) % 128, 6, 3); x.strokeStyle = 'rgba(0,0,0,0.15)'; x.lineWidth = 2; x.strokeRect(0, 0, w, h); }, [4, 2]);
const ico = (r, col) => new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), new THREE.MeshLambertMaterial({color: col, flatShading: true}));
function tree(g, x, z, s = 1, col = '#2fa84f') { g.add(sh(at(cyl(0.18 * s, 0.26 * s, 2.6 * s, M('#7a4a2a'), 7), x, 1.3 * s, z))); const c = ico(1.4 * s, col); c.position.set(x, 3.2 * s, z); c.rotation.set(x, z, 0); g.add(sh(c)); const c2 = ico(1.0 * s, col); c2.position.set(x + 0.5 * s, 4.1 * s, z - 0.2); g.add(sh(c2)); }
function palm(g, x, z, s = 1) { for (let i = 0; i < 6; i++) g.add(sh(at(cyl(0.16 * s, 0.2 * s, 0.7 * s, M('#9a6a3a'), 7), x + i * 0.06 * s, 0.35 * s + i * 0.68 * s, z))); for (let i = 0; i < 6; i++) { const l = box(0.4 * s, 0.06, 2.2 * s, M('#34b05a')); l.position.set(x + 0.36 * s + Math.sin(i) * 0.9 * s, 4.2 * s, z + Math.cos(i) * 0.9 * s); l.rotation.set(0.5, i * 1.05, 0); g.add(l); } }
function rock(g, x, z, s, col = '#2a2a33') { const r = ico(s, col); r.position.set(x, s * 0.5, z); r.rotation.set(x, z, x * z); g.add(sh(r)); }
function boatObj() { const b = new THREE.Group(); b.add(sh(at(box(3.0, 1.1, 8.0, M('#f4f4f8')), 0, 0.55, 0))); b.add(sh(at(box(3.04, 0.25, 8.04, M('#1f6fb0')), 0, 0.25, 0)));
  const bow = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.4, 4), M('#f4f4f8')); bow.rotation.set(Math.PI / 2, Math.PI / 4, 0); bow.scale.set(1, 1, 0.45); bow.position.set(0, 0.6, -5.1); b.add(sh(bow));
  b.add(at(box(2.8, 0.08, 7.6, M('#c9a26a')), 0, 1.12, 0)); b.add(sh(at(box(2.2, 1.6, 2.6, M('#f4f4f8')), 0, 1.95, 1.6))); b.add(at(box(2.22, 0.6, 2.62, B('#7fd0ff')), 0, 2.2, 1.6));
  b.add(at(cyl(0.05, 0.05, 2.2, M('#888')), 0.6, 3.8, 1.6)); const ant = cyl(0.04, 0.04, 1.0, M('#888')); ant.position.set(0.85, 4.8, 1.6); ant.rotation.z = 0.9; b.add(ant);
  for (const sx of [-1, 1]) b.add(at(box(0.06, 0.5, 7.0, M('#d0d0d8')), sx * 1.45, 1.4, -0.4)); b.add(at(box(0.5, 0.06, 0.02, M('#c0392b')), -1.52, 0.75, -1)); return b; }
function islandObj(dark) { const g = new THREE.Group(); const m = dark ? '#1f5a3a' : '#2fa84f';
  g.add(sh(at(new THREE.Mesh(new THREE.SphereGeometry(30, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({color: m, flatShading: true})), 0, -6, 0)));
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = 18 + (i % 3) * 5; const c = ico(4 + (i % 4), i % 2 ? m : '#3cbf5a'); c.position.set(Math.cos(a) * r, 12 + (i % 5) * 2, Math.sin(a) * r * 0.6); g.add(c); }
  const pk = new THREE.Mesh(new THREE.ConeGeometry(12, 22, 7), new THREE.MeshLambertMaterial({color: '#2a8a48', flatShading: true})); pk.position.set(-6, 30, -4); g.add(pk);
  const beach = new THREE.Mesh(new THREE.CylinderGeometry(33, 34, 1, 24), M('#f3dca0')); beach.position.y = -0.2; g.add(beach); return g; }
function footprints(g, x0, z0, n, dir, col = 'rgba(0,0,0,0)') { const grp = new THREE.Group(); const fm = M('#c9a66a');
  for (let k = 0; k < n; k++) { const off = (k - (n - 1) / 2) * 0.55; for (let i = 0; i < 9; i++) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.11, 10), fm); f.scale.set(1, 1.7, 1); f.rotation.x = -Math.PI / 2;
    f.position.set(x0 + off + (i % 2 ? 0.12 : -0.12), 0.025, z0 + i * 0.55 * dir); grp.add(f); } } g.add(grp); return grp; }

// ---- SEA (day): our boat, the island, smoke
const SEA = newSet('sea');
{ const g = SEA; const w = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshLambertMaterial({map: waterTex})); w.rotation.x = -Math.PI / 2; g.add(w); SEA.water = w;
  SEA.boat = boatObj(); g.add(SEA.boat); SEA.island = islandObj(); SEA.island.position.set(10, 0, -120); g.add(SEA.island);
  SEA.smoke = []; for (let i = 0; i < 10; i++) { const s = sph(2.2 + i * 0.4, M('#e8e8ee', {transparent: true, opacity: 0.7})); g.add(s); SEA.smoke.push(s); }
  SEA.raft = new THREE.Group(); SEA.raft.add(sh(at(new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.35, 10, 20), M('#ff7a1a')), 0, 0.3, 0))); SEA.raft.children[0].rotation.x = Math.PI / 2; SEA.raft.add(at(box(2, 0.1, 2, M('#2a2a35')), 0, 0.15, 0)); g.add(SEA.raft);
  SEA.ship = new THREE.Group(); SEA.ship.add(sh(at(box(10, 6, 50, M('#c0392b')), 0, 3, 0))); SEA.ship.add(at(box(10.1, 2, 50.1, M('#1a1a22')), 0, 0.6, 0)); for (let i = 0; i < 6; i++) SEA.ship.add(sh(at(box(3, 3, 6, M(['#2f8fe0', '#f2c94c', '#3cbf5a'][i % 3])), (i % 2) * 3.2 - 1.6, 7.5, -15 + Math.floor(i / 2) * 7))); SEA.ship.add(sh(at(box(8, 8, 6, M('#f4f4f4')), 0, 10, 18))); g.add(SEA.ship);
  g.add(new THREE.HemisphereLight('#dff4ff', '#4a7a9a', 1.25)); const sun = new THREE.DirectionalLight('#fff2d0', 1.5); sun.position.set(-20, 30, 15); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, {left: -12, right: 12, top: 12, bottom: -12}); g.add(sun);
}
function seaScene(t, o = {}) { showSet('sea'); const b = SEA.boat; b.position.set(0, Math.sin(t * 1.2) * 0.08, 0); b.rotation.set(Math.sin(t * 0.9) * 0.02, 0, Math.sin(t * 1.1) * 0.025);
  SEA.island.visible = o.island !== false; SEA.raft.visible = !!o.raft; SEA.ship.visible = !!o.raft; b.visible = !o.raft; SEA.raft.position.set(0, Math.sin(t * 1.4) * 0.1, 0); SEA.ship.position.set(-26, 0, -40); SEA.ship.rotation.y = 0.5;
  SEA.smoke.forEach((s, i) => { const k = (i / 10 + t * 0.03) % 1; s.visible = o.island !== false; s.position.set(14 + k * 8, 28 + k * 50, -126); s.scale.setScalar(0.6 + k * 1.4); s.material.opacity = 0.75 * (1 - k); }); }
const DECK = {y: 1.16};

// ---- BEACH: sand, rocks, palms, the sea; the second boat
const BCH = newSet('beach');
{ const g = BCH; floor(g, 80, 30, new THREE.MeshLambertMaterial({map: sandTex}), 0); g.children[g.children.length - 1].position.z = 4;
  const w = new THREE.Mesh(new THREE.PlaneGeometry(400, 200), new THREE.MeshLambertMaterial({map: waterTex})); w.rotation.x = -Math.PI / 2; w.position.set(0, -0.05, -110); g.add(w); BCH.water = w;
  for (const [x, z, s] of [[-9, -9, 1.6], [-7, -10, 1.1], [8, -9.5, 1.8], [10.5, -8, 1.2], [-13, -6, 2.2], [13, -5, 2.4], [5, -10.5, 0.9]]) rock(g, x, z, s);
  for (let i = 0; i < 14; i++) { const x = -20 + i * 3.1, z = 11 + (i % 3) * 2; i % 2 ? palm(g, x, z, 1 + (i % 3) * 0.2) : tree(g, x, z, 1.2, i % 4 ? '#2fa84f' : '#3cbf5a'); }
  g.add(at(cyl(0.15, 0.18, 1.6, M('#7a4a2a')), 2.2, 0.8, -7.2)); const rope = cyl(0.05, 0.05, 2.4, M('#d9b46a')); rope.rotation.set(Math.PI / 2.4, 0, 0); rope.position.set(2.2, 0.5, -8.4); g.add(rope); BCH.post = [2.2, -7.2];
  BCH.prints = footprints(g, -1.2, -6.5, 1, 1);
  BCH.boat2 = boatObj(); BCH.boat2.position.set(-6, 0, -34); BCH.boat2.rotation.y = 0.5; g.add(BCH.boat2);
  BCH.hemi = new THREE.HemisphereLight('#e6f6ff', '#c9a66a', 1.2); g.add(BCH.hemi); BCH.sun = new THREE.DirectionalLight('#fff0d0', 1.5); BCH.sun.position.set(-15, 25, 10); BCH.sun.castShadow = true; BCH.sun.shadow.mapSize.set(1024, 1024); Object.assign(BCH.sun.shadow.camera, {left: -15, right: 15, top: 15, bottom: -15}); g.add(BCH.sun);
}
function beachMood(m) { // 'day' | 'sunset' | 'storm'
  const d = m === 'day'; BCH.water.material.map = d ? waterTex : nightWater; BCH.hemi.color.set(d ? '#e6f6ff' : m === 'sunset' ? '#ffb38a' : '#8aa0c8'); BCH.hemi.intensity = d ? 1.2 : 0.9; BCH.sun.color.set(d ? '#fff0d0' : m === 'sunset' ? '#ff8a5a' : '#9ab0d8'); BCH.sun.intensity = d ? 1.5 : 0.9;
  BG_SKY = d ? '#8fd3ff' : m === 'sunset' ? '#ff9a7a' : '#3a4a6a'; }
let BG_SKY = '#8fd3ff'; let BG_OVR = null;

// ---- FOREST: trail, carved tree, cabin exterior, concrete structure with hatch
const FOR = newSet('forest');
{ const g = FOR; floor(g, 90, 90, new THREE.MeshLambertMaterial({map: grassTex}));
  const path = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 60), M('#b8925a')); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.02, 0); g.add(path);
  for (let i = 0; i < 46; i++) { const side = i % 2 ? 1 : -1, z = -28 + Math.floor(i / 2) * 2.6, x = side * (3.2 + ((i * 7) % 5) * 1.4); if (Math.abs(x - 3.4) < 1.2 && Math.abs(z + 2) < 1.5) continue; if (Math.abs(x + 8) < 5.5 && z > -17 && z < 0) continue; if (Math.abs(x - 8) < 4 && Math.abs(z - 10) < 4) continue; tree(g, x, z, 1.1 + (i % 3) * 0.25, ['#2fa84f', '#3cbf5a', '#249a44'][i % 3]); }
  // carved tree
  g.add(sh(at(cyl(0.55, 0.7, 6, M('#7a4a2a'), 9), 3.4, 3, -2))); const cv = ico(2.6, '#2a9a48'); cv.position.set(3.4, 7, -2); g.add(sh(cv));
  const carve = textTex("DON'T TRUST|THE MAN WHO|BROUGHT YOU|HERE||14.10.2006", 256, 320, '#c8925a', '#4a2410', 'bold 30px serif');
  const cp = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.15), new THREE.MeshBasicMaterial({map: carve})); cp.position.set(3.4, 1.7, -1.42); cp.rotation.y = -0.15; g.add(cp); FOR.carve = cp;
  // cabin exterior (clearing at -8,-12)
  const cab = new THREE.Group(); const lw = new THREE.MeshLambertMaterial({map: logTex('#8a5a32', '#6a4224')}); cab.add(sh(at(box(5, 2.8, 4, lw), 0, 1.4, 0)));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(4.0, 1.8, 4), M('#5a8a3a')); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.85); roof.position.y = 3.7; cab.add(sh(roof));
  cab.add(at(box(1.0, 2.0, 0.08, M('#4a2a14')), 0, 1.0, 2.02)); cab.add(at(box(0.9, 0.7, 0.06, M('#1a1a22')), -1.6, 1.6, 2.02)); cab.add(at(box(0.9, 0.7, 0.06, M('#1a1a22')), 1.6, 1.6, 2.02));
  cab.position.set(-8, 0, -12); g.add(cab); FOR.cabLight = lampLight(g, -8, 1.4, -9.6, '#ffd38a', 0, 6);
  const sandPatch = new THREE.Mesh(new THREE.PlaneGeometry(7, 5), new THREE.MeshLambertMaterial({map: sandTex})); sandPatch.rotation.x = -Math.PI / 2; sandPatch.position.set(-8, 0.015, -7.6); g.add(sandPatch);
  FOR.six = footprints(g, -8, -9.6, 6, 1); FOR.six.scale.set(0.55, 1, 0.55); FOR.six.position.set(-3.6, 0, -4.3);
  // concrete structure + hatch (8,10)
  const cc = new THREE.MeshLambertMaterial({map: concrete('#a8aab0', '#8a8c94')}); g.add(sh(at(box(5, 3.2, 3.5, cc), 9, 1.6, 12))); g.add(at(box(1.2, 2.0, 0.06, M('#2a2d35')), 9, 1.0, 10.22));
  g.add(sh(at(box(1.6, 0.2, 1.6, M('#5a5f6a')), 8, 0.1, 9.0))); g.add(at(box(1.3, 0.05, 1.3, M('#7a8090')), 8, 0.22, 9.0)); g.add(at(cyl(0.12, 0.12, 0.06, M('#c0392b')), 8.2, 0.27, 9.0));
  FOR.hemi = new THREE.HemisphereLight('#e8fff0', '#3a6a3a', 1.1); g.add(FOR.hemi); FOR.sun = new THREE.DirectionalLight('#fff2d0', 1.3); FOR.sun.position.set(-10, 25, 10); FOR.sun.castShadow = true; FOR.sun.shadow.mapSize.set(1024, 1024); Object.assign(FOR.sun.shadow.camera, {left: -20, right: 20, top: 20, bottom: -20}); g.add(FOR.sun);
}
function forestNight(n) { FOR.hemi.color.set(n ? '#7a90c8' : '#e8fff0'); FOR.hemi.intensity = n ? 0.7 : 1.1; FOR.sun.color.set(n ? '#9ab0e8' : '#fff2d0'); FOR.sun.intensity = n ? 0.6 : 1.3; FOR.cabLight.intensity = n ? 14 : 0; BG_SKY = n ? '#1a2440' : '#9fe0ff'; }

// ---- CABIN interior
const CAB = newSet('cabin');
{ const g = CAB; room(g, 7, 6, 3.0, new THREE.MeshLambertMaterial({map: logTex('#9a6a3a', '#7a4a24')}), new THREE.MeshLambertMaterial({map: planks}), '#5a3a20');
  win(g, -1.8, 1.7, -2.95, 0, skyWin('#7fd8ff', '#d8f4ff', false), 1.3, 1.0); g.add(at(box(0.5, 0.04, 0.04, M('#f4f0e8')), -1.8, 1.6, -2.88));
  g.add(sh(at(box(1.4, 0.08, 0.8, M('#7a4a2a')), 1.8, 0.8, -2.4))); for (const [a, b] of [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]]) g.add(at(box(0.06, 0.8, 0.06, M('#5a3420')), 1.8 + a, 0.4, -2.4 + b));
  g.add(sh(at(box(0.6, 0.35, 0.3, M('#6a5a3a')), 1.6, 1.02, -2.45))); g.add(at(cyl(0.06, 0.06, 0.04, M('#ddd')), 1.45, 1.05, -2.29)); g.add(at(cyl(0.01, 0.01, 0.5, M('#999')), 1.8, 1.4, -2.5));
  for (let i = 0; i < 4; i++) g.add(at(cyl(0.07, 0.07, 0.16, M('#c0c4cc')), 2.3 + (i % 2) * 0.2, 0.08, -1.6 + i * 0.12));
  for (let i = 0; i < 6; i++) { const p = box(0.3, 0.01, 0.22, M(i % 2 ? '#ffffff' : '#f6ecd8')); p.position.set(-0.6 + (i % 3) * 0.5, 0.01, 0.2 + Math.floor(i / 3) * 0.5); p.rotation.y = i * 0.7; g.add(p); }
  chair(g, -2.4, 0.6, 0.6, '#6b3b2a'); g.add(sh(at(box(2.0, 0.4, 0.9, M('#8a6a4a')), -2.4, 0.2, 2.2)));
  CAB.lamp = lampLight(g, 0, 2.6, 0, '#ffe0a8', 14, 8); CAB.hemi = new THREE.HemisphereLight('#fff0dc', '#3a2a24', 0.95); g.add(CAB.hemi); keyLight(g, [1.4, 2.8, 2.4], [0, 0.3, -1]);
}
// ---- RESEARCH STATION interior
const STA = newSet('station');
{ const g = STA; room(g, 10, 8, 3.2, new THREE.MeshLambertMaterial({map: concrete('#9fd0c8', '#8ac0b8')}), new THREE.MeshLambertMaterial({map: tiles('#d8dce0', '#c4c8cc')}), '#c8ccd0');
  STA.door = at(box(1.4, 2.4, 0.05, M('#1a2a1a')), -3.6, 1.2, 3.96); g.add(STA.door); g.add(at(box(1.6, 0.12, 0.1, M('#d0d0d0')), -3.6, 2.46, 3.95));
  for (const x of [-2.4, 0, 2.4]) { g.add(sh(at(box(1.8, 0.08, 0.9, M('#d8d0c0')), x, 0.95, -3.2))); g.add(at(box(0.06, 0.95, 0.8, M('#9a9a9a')), x - 0.85, 0.47, -3.2)); g.add(at(box(0.06, 0.95, 0.8, M('#9a9a9a')), x + 0.85, 0.47, -3.2));
    g.add(sh(at(box(0.7, 0.6, 0.6, M('#e8e0c8')), x, 1.3, -3.3))); g.add(at(box(0.55, 0.42, 0.02, B(x === 0 ? '#5affb0' : '#2a3a3a')), x, 1.32, -2.99)); }
  for (let i = 0; i < 8; i++) { const p = box(0.3, 0.02 + (i % 3) * 0.02, 0.24, M(['#f2c94c', '#ffffff', '#7fd0ff'][i % 3])); p.position.set(-0.4 + (i % 4) * 0.35, 1.0, -3.0 + Math.floor(i / 4) * 0.2); g.add(p); }
  g.add(sh(at(box(0.7, 1.0, 0.5, M('#f4f4f4')), 4.2, 0.5, -1.0))); g.add(at(box(0.3, 0.3, 0.02, B('#ff5f78')), 4.2, 1.2, -0.74)); g.add(sh(at(box(1.8, 0.6, 0.8, M('#e8ecf0')), 3.6, 0.5, 1.6)));
  const slab = box(3, 0.2, 1.4, M('#8a8c94')); slab.position.set(1.8, 0.2, 2.4); slab.rotation.set(0.1, 0.4, 0.2); g.add(sh(slab)); g.add(at(box(2.4, 0.05, 1.8, M('#3a6a4a')), 1.6, 3.18, 2.0));
  STA.alarm = lampLight(g, 0, 2.8, 0, '#ff2a2a', 0, 12); STA.hemi = new THREE.HemisphereLight('#f0fff8', '#3a4a48', 1.05); g.add(STA.hemi); STA.key = keyLight(g, [2, 3.0, 3], [0, 0.6, -2]); lampLight(g, 0, 2.2, -3.0, '#5affb0', 4, 4);
}
// ---- BASEMENT monitor room
const BAS = newSet('basement');
{ const g = BAS; room(g, 6, 10, 2.8, new THREE.MeshLambertMaterial({map: concrete('#5a6270', '#4a5260')}), new THREE.MeshLambertMaterial({map: concrete('#4a4f58', '#3a3f48')}), '#3a3f48');
  g.add(at(box(2.4, 0.15, 0.3, M('#3a3f48')), 0, 2.7, 2)); // pipes
  g.add(at(cyl(0.08, 0.08, 10, M('#8a6a3a')), 2.7, 2.5, 0)); g.children[g.children.length - 1].rotation.x = Math.PI / 2;
  const dr = box(1.4, 2.3, 0.15, M('#6a7080')); dr.position.set(0, 1.15, -0.5); g.add(dr); g.add(at(box(1.4, 0.4, 0.16, M('#9aa0aa')), 0, 1.0, -0.5)); g.add(at(box(0.5, 0.4, 0.17, B('#7fd0ff')), 0, 1.75, -0.5));
  g.add(at(box(2.0, 2.8, 0.15, M('#5a6270')), -1.75, 1.4, -0.5)); g.add(at(box(2.0, 2.8, 0.15, M('#5a6270')), 1.75, 1.4, -0.5));
  BAS.scr = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { const s = box(1.1, 0.7, 0.05, B('#1a2028')); s.position.set(-1.3 + c * 1.3, 1.0 + r * 0.85, -4.88); g.add(s); BAS.scr.push(s); }
  BAS.scr[1].material = B('#bfe8ff'); g.add(sh(at(box(4, 0.1, 0.8, M('#3a3f48')), 0, 0.8, -4.3)));
  BAS.light = lampLight(g, 0, 1.6, -3.6, '#7fd0ff', 16, 6); lampLight(g, 0, 2.5, 2.5, '#ffd38a', 6, 6); g.add(new THREE.HemisphereLight('#a8c0e0', '#1a1e28', 0.6));
}
// ---- INTERVIEW room (after the rescue)
const OFF = newSet('office');
{ const g = OFF; room(g, 8, 8, 3.2, new THREE.MeshLambertMaterial({map: paint('#5a8ab0')}), new THREE.MeshLambertMaterial({map: tiles('#d8dce0', '#c4c8cc')}), '#e8ecf0');
  g.add(sh(at(box(2.4, 0.08, 1.2, M('#8a6a4a')), 0, 0.95, -0.6))); for (const [a, b] of [[-1.1, -0.5], [1.1, -0.5], [-1.1, 0.5], [1.1, 0.5]]) g.add(at(box(0.07, 0.95, 0.07, M('#4a3a2a')), a, 0.47, -0.6 + b));
  chair(g, 0, -1.6, 0, '#2a3140'); chair(g, 0, 0.5, Math.PI, '#2a3140'); win(g, 2.4, 2.0, -3.88, 0, skyWin('#7fd8ff', '#d8f4ff', true), 2.0, 1.4);
  g.add(new THREE.HemisphereLight('#f4f8ff', '#3a4050', 1.05)); keyLight(g, [1.6, 3.0, 2.6], [0, 0.8, -0.8]);
}
// ---- DANIEL'S APARTMENT at night, window onto the street
const APT = newSet('apt');
{ const g = APT; floor(g, 30, 30, M('#3a3f4a')); const fl = new THREE.Mesh(new THREE.PlaneGeometry(8, 7), new THREE.MeshLambertMaterial({map: planks})); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.01, 0); g.add(fl);
  const wm = M('#e0a85a'); g.add(sh(at(box(8, 3, 0.2, wm), 0, 1.5, 3.5))); g.add(sh(at(box(0.2, 3, 7, wm), -4, 1.5, 0))); g.add(sh(at(box(0.2, 3, 7, wm), 4, 1.5, 0))); g.add(at(box(8, 0.2, 7, M('#f0e0c8')), 0, 3, 0));
  // front wall with a big window (gap) at z=-3.5
  g.add(sh(at(box(2.5, 3, 0.2, wm), -2.75, 1.5, -3.5))); g.add(sh(at(box(2.5, 3, 0.2, wm), 2.75, 1.5, -3.5))); g.add(sh(at(box(3, 0.9, 0.2, wm), 0, 0.45, -3.5))); g.add(sh(at(box(3, 0.6, 0.2, wm), 0, 2.7, -3.5)));
  g.add(at(box(3.1, 0.08, 0.3, M('#f4f0e8')), 0, 0.92, -3.45)); g.add(at(box(0.06, 1.5, 0.1, M('#f4f0e8')), 0, 1.65, -3.5));
  sofa(g, 0, 1.6, Math.PI, '#2f8fe0'); g.add(sh(at(box(1.2, 0.4, 0.6, M('#7a4a2a')), 0, 0.2, 0.2))); APT.ph = phoneObj(); APT.ph.position.set(0.3, 0.41, 0.2); g.add(APT.ph);
  const bx = new THREE.Group(); bx.add(at(box(0.7, 0.4, 0.5, M('#c9a26a')), 0, 0.2, 0)); bx.position.set(-2.8, 0, 1.6); g.add(bx);
  g.add(at(cyl(0.18, 0.25, 0.35, B('#ffd38a')), 2.8, 1.0, 2.6)); g.add(at(cyl(0.03, 0.03, 0.8, M('#333')), 2.8, 0.4, 2.6)); APT.lamp = lampLight(g, 2.6, 1.4, 2.2, '#ffcf8a', 12, 7);
  // street outside
  const road = new THREE.Mesh(new THREE.PlaneGeometry(40, 8), M('#2a2d35')); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.02, -9); g.add(road);
  g.add(at(cyl(0.08, 0.08, 4.2, M('#555')), 3.0, 2.1, -12)); g.add(at(box(0.8, 0.1, 0.3, B('#ffe8a8')), 2.7, 4.2, -12)); lampLight(g, 2.6, 3.8, -12, '#ffe0a0', 30, 10);
  const fac = texCanvas(256, 128, (x, w, h) => { x.fillStyle = '#4a4060'; x.fillRect(0, 0, w, h); for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i * 3 + j) % 5 === 0 ? '#ffd38a' : '#2a2a40'; x.fillRect(8 + i * 25, 8 + j * 30, 14, 18); } });
  g.add(at(box(30, 10, 1, new THREE.MeshLambertMaterial({map: fac})), 0, 5, -16));
  g.add(new THREE.HemisphereLight('#8aa0d8', '#1a1a28', 0.55));
}
function showSet(name) { for (const k in SETS) SETS[k].visible = k === name; }
const BGC = {sea: '#8fd3ff', beach: '#8fd3ff', forest: '#9fe0ff', cabin: '#1a1410', station: '#1a1410', basement: '#0a0c12', office: '#1a1410', apt: '#0d1424'};
