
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


