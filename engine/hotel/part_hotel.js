
// ================= THE BODY IN THE WRONG ROOM: people =================
const HAYES = person({top: '#e9e2d0', coat: '#2f4f7f', pants: '#2a2f45', tie: '#1f6f7a', hair: 'short', hairColor: '#2a1e18', skin: '#e8bd95'});
const RACHEL = person({top: '#c0394b', pants: '#2a2a35', hair: 'long', hairColor: '#3a2218', skin: '#f3d0b0'});
const MANAGER = person({top: '#5a6070', pants: '#3a3f4a', tie: '#7a2a8a', glasses: true, hair: 'short', hairColor: '#8a8a8a', skin: '#f0c9a8'});
const BODY = person({top: '#2a2a35', pants: '#1f1f28', tie: '#8a1f2b', hair: 'short', hairColor: '#6a6a6a', skin: '#e8c09a'});
const OLIVIA = person({top: '#1f7a8c', pants: '#22283a', hair: 'long', hairColor: '#e8c35a', skin: '#f6d6bb'});
const ELEANOR = person({top: '#1f8a5a', skirt: '#1f8a5a', hair: 'long', hairColor: '#120c10', skin: '#f3d3b8'});
const DANIEL = person({top: '#e8a33d', pants: '#3a3a55', hair: 'short', hairColor: '#7a4a2a', skin: '#e8c09a'});
const FIGURE = person({top: '#141218', pants: '#141218', skin: '#141218', hood: true, faceless: true, shoe: '#0c0b0f', shadow: false});
const PEOPLE = [HAYES, RACHEL, MANAGER, BODY, OLIVIA, ELEANOR, DANIEL, FIGURE];
const CHARMAP = {HAYES, RACHEL, MANAGER, BODY, OLIVIA, ELEANOR, DANIEL, FIGURE};
const glowW = new THREE.PointLight('#a9c4ff', 0, 3.5, 2); scene.add(glowW);
const marble = texCanvas(256, 256, (x, w, h) => { x.fillStyle = '#f4efe6'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(160,140,120,0.35)'; x.lineWidth = 2; for (let i = 0; i < 10; i++) { x.beginPath(); x.moveTo(0, i * 30); x.bezierCurveTo(80, i * 30 + 40, 160, i * 30 - 30, 256, i * 30 + 20); x.stroke(); } x.strokeStyle = '#d9c9a8'; x.lineWidth = 3; x.strokeRect(0, 0, w, h); }, [6, 5]);
const carpet = (a, b) => texCanvas(128, 128, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(16 + i * 32, 16 + j * 32, 8, 0, 7); x.fill(); } }, [5, 8]);
const damask = (a, b) => texCanvas(128, 128, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.ellipse(16 + i * 32 + (j % 2) * 16, 16 + j * 32, 6, 12, 0, 0, 7); x.fill(); } }, [4, 2]);
function plate(g, x, y, z, ry, txt) { const t = texCanvas(64, 32, (c) => { c.fillStyle = '#d4af37'; c.fillRect(0, 0, 64, 32); c.fillStyle = '#2a1a10'; c.font = 'bold 22px serif'; c.textAlign = 'center'; c.fillText(txt, 32, 24); }); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.2), new THREE.MeshBasicMaterial({map: t})); p.position.set(x, y, z); p.rotation.y = ry; g.add(p); }
function bed(g, x, z, ry, col) { const b = new THREE.Group(); b.add(sh(at(box(2.0, 0.5, 2.4, M('#5a3a22')), 0, 0.25, 0))); b.add(sh(at(box(1.95, 0.2, 2.3, M('#f4f0e8')), 0, 0.6, 0))); b.add(sh(at(box(2.0, 0.08, 1.6, M(col)), 0, 0.72, 0.35)));
  for (const sx of [-0.5, 0.5]) b.add(sh(at(box(0.7, 0.18, 0.45, M('#ffffff')), sx, 0.78, -0.85))); b.add(sh(at(box(2.2, 1.4, 0.15, M('#7a4a2a')), 0, 0.9, -1.2))); b.position.set(x, 0, z); b.rotation.y = ry; g.add(b); return b; }

// ---- EXTERIOR: the Grand Royal at dawn
const EXT = newSet('ext');
{ const g = EXT; floor(g, 200, 200, M('#8a8f9a')); const sw = new THREE.Mesh(new THREE.PlaneGeometry(60, 6), M('#d9d4c8')); sw.rotation.x = -Math.PI / 2; sw.position.set(0, 0.02, -8); g.add(sw);
  const fac = texCanvas(256, 512, (x, w, h) => { x.fillStyle = '#e8dcc0'; x.fillRect(0, 0, w, h); for (let fl = 0; fl < 14; fl++) for (let i = 0; i < 8; i++) { x.fillStyle = (fl * 7 + i * 3) % 11 === 0 ? '#ffd38a' : '#7fb0d8'; x.fillRect(12 + i * 30, 20 + fl * 34, 20, 24); } });
  g.add(sh(at(box(18, 30, 8, new THREE.MeshLambertMaterial({map: fac})), 0, 15, -16)));
  const sign = texCanvas(512, 96, (x) => { x.fillStyle = '#1a1a2a'; x.fillRect(0, 0, 512, 96); x.fillStyle = '#ffd23f'; x.font = 'bold 64px serif'; x.textAlign = 'center'; x.fillText('GRAND ROYAL', 256, 70); });
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.7), new THREE.MeshBasicMaterial({map: sign})); sg.position.set(0, 7.5, -11.9); g.add(sg);
  g.add(sh(at(box(8, 0.4, 3, M('#c0394b')), 0, 4.2, -10.5))); for (const x of [-3.6, 3.6]) g.add(sh(at(cyl(0.18, 0.18, 4.2, M('#d4af37')), x, 2.1, -9.2)));
  g.add(at(box(3, 3.2, 0.1, B('#ffe2a8')), 0, 1.6, -11.95));
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(3, 6), M('#c0394b')); rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.03, -8.5); g.add(rug);
  const pc = new THREE.Group(); pc.add(sh(at(box(1.9, 0.6, 4.2, M('#f4f4f8')), 0, 0.65, 0))); pc.add(sh(at(box(1.7, 0.6, 2.2, M('#1a2a5a')), 0, 1.25, -0.2)));
  const lr = box(0.5, 0.15, 0.25, B('#ff2a2a')), lb = box(0.5, 0.15, 0.25, B('#2a5aff')); lr.position.set(-0.35, 1.62, -0.2); lb.position.set(0.35, 1.62, -0.2); pc.add(lr); pc.add(lb); EXT.lr = lr; EXT.lb = lb;
  for (const [x, z] of [[-0.95, 1.4], [0.95, 1.4], [-0.95, -1.4], [0.95, -1.4]]) { const w = cyl(0.36, 0.36, 0.25, M('#111'), 18); w.rotation.z = Math.PI / 2; w.position.set(x, 0.36, z); pc.add(w); }
  pc.position.set(4.5, 0, -3.5); pc.rotation.y = Math.PI / 2; g.add(pc);
  EXT.L1 = lampLight(g, 4.2, 2.2, -3.5, '#ff3a3a', 0, 10); EXT.L2 = lampLight(g, 4.8, 2.2, -3.5, '#3a6aff', 0, 10);
  for (const x of [-7, 7]) { g.add(at(cyl(0.2, 0.25, 2.4, M('#5a3a22')), x, 1.2, -7.5)); g.add(sh(at(sph(1.3, M('#3dbb7a')), x, 3.0, -7.5))); }
  g.add(new THREE.HemisphereLight('#ffd8e8', '#5a6070', 1.1)); const sun = new THREE.DirectionalLight('#ffc8a0', 1.4); sun.position.set(-12, 10, 14); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, {left: -15, right: 15, top: 15, bottom: -15}); g.add(sun);
}
function policeLights(t) { const a = Math.sin(t * 9) > 0; EXT.L1.intensity = a ? 30 : 2; EXT.L2.intensity = a ? 2 : 30; EXT.lr.material.color.set(a ? '#ff2a2a' : '#5a1010'); EXT.lb.material.color.set(a ? '#1a2a5a' : '#2a6aff'); }
// ---- LOBBY
const LOB = newSet('lobby');
{ const g = LOB; floor(g, 18, 14, new THREE.MeshLambertMaterial({map: marble}));
  const wl = new THREE.MeshLambertMaterial({map: damask('#1f6f7a', '#2a8a94')});
  g.add(sh(at(box(18, 5, 0.2, wl), 0, 2.5, -7))); for (const sx of [-1, 1]) g.add(sh(at(box(0.2, 5, 14, wl), sx * 9, 2.5, 0))); g.add(at(box(18, 0.2, 14, M('#f4ecd8')), 0, 5, 0));
  for (const x of [-6, -2, 2, 6]) g.add(sh(at(cyl(0.3, 0.3, 5, M('#f4ecd8')), x, 2.5, -3))); for (const x of [-6, -2, 2, 6]) g.add(at(box(0.8, 0.3, 0.8, M('#d4af37')), x, 4.85, -3));
  g.add(sh(at(box(4.5, 1.1, 0.9, M('#5a2a1a')), -4.5, 0.55, -5.4))); g.add(at(box(4.6, 0.08, 1.0, M('#f4efe6')), -4.5, 1.14, -5.4)); g.add(at(box(4.5, 0.1, 0.05, M('#d4af37')), -4.5, 0.9, -4.94));
  for (const x of [4.0, 6.0]) { g.add(at(box(1.5, 2.8, 0.1, M('#d4af37')), x, 1.4, -6.88)); g.add(at(box(0.04, 2.8, 0.12, M('#8a6a1a')), x, 1.4, -6.85)); g.add(at(box(0.5, 0.2, 0.05, B('#ff8a3a')), x, 3.1, -6.88)); }
  const run = new THREE.Mesh(new THREE.PlaneGeometry(3, 14), M('#a8202e')); run.rotation.x = -Math.PI / 2; run.position.set(0, 0.01, 0); g.add(run);
  sofa(g, 5.6, 2.4, -Math.PI / 2, '#d4a53c'); sofa(g, -5.6, 2.4, Math.PI / 2, '#d4a53c'); plant(g, -8, -6); plant(g, 8, -6); plant(g, -8, 6); plant(g, 8, 6);
  const ch = new THREE.Group(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ch.add(at(sph(0.12, B('#fff0c0')), Math.cos(a) * 1.1, 0, Math.sin(a) * 1.1)); ch.add(at(sph(0.08, B('#fff6d8')), Math.cos(a) * 0.6, -0.4, Math.sin(a) * 0.6)); } ch.position.set(0, 4.3, 0); g.add(ch);
  lampLight(g, 0, 4.0, 0, '#ffe0a8', 40, 16); lampLight(g, -4.5, 3, -4, '#ffd8a0', 16, 9);
  g.add(new THREE.HemisphereLight('#fff4e0', '#4a3a30', 1.05)); keyLight(g, [2, 4.6, 5], [0, 0.6, -2], 60);
}
// ---- 6TH FLOOR CORRIDOR
const COR = newSet('corridor');
{ const g = COR; floor(g, 4, 20, new THREE.MeshLambertMaterial({map: carpet('#8a1f2b', '#d4af37')}));
  const wl = new THREE.MeshLambertMaterial({map: damask('#f0dcb0', '#e0c890')});
  for (const sx of [-1, 1]) g.add(sh(at(box(0.2, 3.4, 20, wl), sx * 1.8, 1.7, 0))); g.add(at(box(3.6, 0.2, 20, M('#f4ecd8')), 0, 3.4, 0)); g.add(sh(at(box(3.6, 3.4, 0.2, wl), 0, 1.7, -10)));
  const nums = {'-1': ['601', '605', '609', '614', '618'], '1': ['602', '606', '610', '612', '616']};
  for (const sx of [-1, 1]) [6, 2.5, -1, -4, -7].forEach((z, i) => { const d = box(0.08, 2.4, 1.1, M(sx < 0 && i === 3 ? '#4a2a1a' : '#7a3a22')); d.position.set(sx * 1.72, 1.2, z); g.add(d); plate(g, sx * 1.66, 2.6, z, sx < 0 ? Math.PI / 2 : -Math.PI / 2, nums[sx][i]); if (sx < 0 && i === 3) COR.d614 = d; });
  for (const r of [0.6, -0.6]) { const tp = box(0.04, 0.12, 1.6, M('#ffd23f')); tp.position.set(-1.66, 1.4, -4); tp.rotation.x = r; g.add(tp); }
  for (const z of [7, 3, -1, -5, -9]) { g.add(at(sph(0.1, B('#ffd38a')), -1.65, 2.4, z)); g.add(at(sph(0.1, B('#ffd38a')), 1.65, 2.4, z)); lampLight(g, 0, 3.0, z, '#ffc98a', 8, 6); }
  g.add(new THREE.HemisphereLight('#fff0dc', '#3a2a24', 0.95));
}
// ---- HOTEL ROOM (614 sealed / 812)
const ROOM = newSet('room');
{ const g = ROOM; floor(g, 9, 9, new THREE.MeshLambertMaterial({map: carpet('#3a5a8a', '#5a7aaa')}));
  const wl = new THREE.MeshLambertMaterial({map: damask('#e8d8b8', '#d8c498')});
  g.add(sh(at(box(9, 3.3, 0.2, wl), 0, 1.65, -4.5))); for (const sx of [-1, 1]) g.add(sh(at(box(0.2, 3.3, 9, wl), sx * 4.5, 1.65, 0))); g.add(at(box(9, 0.2, 9, M('#f4ecd8')), 0, 3.3, 0));
  ROOM.bed = bed(g, 0, -2.6, 0, '#8a1f2b');
  g.add(sh(at(box(0.6, 0.6, 0.5, M('#5a3a22')), 1.5, 0.3, -3.8))); g.add(at(cyl(0.05, 0.06, 0.16, M('#cfe8ff', {transparent: true, opacity: 0.6})), 1.45, 0.68, -3.75));
  const note = box(0.16, 0.005, 0.12, M('#fff6dd')); note.position.set(1.45, 0.605, -3.75); g.add(note);
  g.add(at(cyl(0.12, 0.16, 0.4, B('#ffe0a8')), 1.7, 0.85, -3.9)); lampLight(g, 1.6, 1.2, -3.6, '#ffd8a0', 8, 5);
  const curt = new THREE.Group(); for (let i = 0; i < 8; i++) curt.add(at(box(0.12, 2.6, 0.32, M(i % 2 ? '#7a1f2b' : '#8a2a35')), 0, 1.5, -1.6 + i * 0.32)); curt.position.set(-4.3, 0, 0.8); g.add(curt); ROOM.curt = curt;
  win(g, -4.38, 1.8, 0.8, Math.PI / 2, skyWin('#ff9a6a', '#ffd8a8', true), 2.4, 1.8); ROOM.curtOpen = false;
  g.add(at(box(1.6, 0.9, 0.06, M('#111')), 4.38, 1.8, 0)); g.children[g.children.length - 1].rotation.y = -Math.PI / 2;
  const wd = new THREE.Group(); wd.add(sh(at(box(1.4, 2.4, 0.7, M('#6a4428')), 0, 1.2, 0))); const wdoor = box(0.68, 2.3, 0.05, M('#7a5030')); wdoor.position.set(0.35, 1.2, 0.37); wd.add(wdoor); ROOM.wdoor = wdoor;
  const suit = new THREE.Group(); suit.add(at(box(0.6, 0.45, 0.25, M('#1a1a22')), 0, 0.3, 0)); suit.add(at(box(0.2, 0.06, 0.04, M('#555')), 0, 0.55, 0)); wd.add(suit); ROOM.suit = suit; wd.position.set(3.6, 0, 2.6); wd.rotation.y = -Math.PI / 2; g.add(wd);
  const door = box(1.1, 2.3, 0.08, M('#7a3a22')); door.position.set(-2.4, 1.15, 4.38); g.add(door);
  g.add(sh(at(box(1.4, 0.75, 0.6, M('#5a3a22')), -2.6, 0.38, -4.0)));
  ROOM.hemi = new THREE.HemisphereLight('#fff0dc', '#2a2430', 0.95); g.add(ROOM.hemi); ROOM.key = keyLight(g, [1.4, 3.1, 2.8], [0.2, 0, -1.6]);
}
// ---- PRIVATE SUITE (Eleanor)
const STE = newSet('suite');
{ const g = STE; floor(g, 11, 10, new THREE.MeshLambertMaterial({map: carpet('#f0dcb0', '#e0c890')}));
  const wl = new THREE.MeshLambertMaterial({map: damask('#2a6a5a', '#3a8a74')});
  g.add(sh(at(box(11, 3.6, 0.2, wl), 0, 1.8, -5))); for (const sx of [-1, 1]) g.add(sh(at(box(0.2, 3.6, 10, wl), sx * 5.5, 1.8, 0))); g.add(at(box(11, 0.2, 10, M('#f4ecd8')), 0, 3.6, 0));
  sofa(g, -1.5, -0.8, Math.PI / 2, '#f0b43c'); g.add(sh(at(box(1.2, 0.4, 0.8, M('#5a3a22')), 0, 0.2, -0.8)));
  g.add(sh(at(box(1.6, 0.8, 0.6, M('#f4ecd8')), 3.0, 0.4, -4.6))); STE.mirror = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.5), new THREE.MeshBasicMaterial({color: '#cfe0f0'})); STE.mirror.position.set(3.0, 1.9, -4.88); g.add(STE.mirror); g.add(at(box(1.5, 1.7, 0.05, M('#d4af37')), 3.0, 1.9, -4.92));
  const lip = texCanvas(256, 256, (x, w, h) => { x.fillStyle = '#cfe0f0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#d01828'; x.lineWidth = 7; x.lineCap = 'round'; x.font = 'bold italic 40px serif'; x.fillStyle = '#d01828'; x.textAlign = 'center'; x.fillText('You found', 128, 90); x.fillText('the wrong', 128, 140); x.fillText('body.', 128, 190); }, [1, 1]);
  STE.lipMat = new THREE.MeshBasicMaterial({map: lip}); STE.plainMat = STE.mirror.material;
  bed(g, 2.6, 1.8, -Math.PI / 2, '#1f8a5a');
  win(g, -2.0, 2.0, -4.88, 0, skyWin('#ffb38a', '#ffe8c0', true), 2.4, 1.8); plant(g, -4.8, -4.2); painting(g, -5.38, 2.2, 2.0, Math.PI / 2, 1.6, 1.1, ['#ffd23f', '#5ad8c0', '#5a8aff']);
  lampLight(g, 3.0, 2.4, -4.2, '#ffe0b0', 10, 6); g.add(new THREE.HemisphereLight('#fff4e0', '#3a3024', 1.0)); keyLight(g, [0, 3.4, 3.4], [0.6, 0.5, -1.6]);
}
// ---- SECURITY ROOM (CCTV wall)
const SEC = newSet('security');
{ const g = SEC; room(g, 9, 8, 3.2, new THREE.MeshLambertMaterial({map: paint('#3a4a6a')}), new THREE.MeshLambertMaterial({map: tiles('#4a5060', '#3a4050')}), '#2a3040');
  SEC.scr = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const s = box(1.2, 0.72, 0.05, B(['#5ad8c0', '#7fd0ff', '#9fe0ff', '#5a8aff'][(r + c) % 4])); s.position.set(-2.1 + c * 1.4, 1.1 + r * 0.85, -3.88); g.add(s); SEC.scr.push(s); g.add(at(box(1.3, 0.8, 0.04, M('#111')), -2.1 + c * 1.4, 1.1 + r * 0.85, -3.92)); }
  g.add(sh(at(box(4.4, 0.1, 1.0, M('#2a2d35')), 0, 0.95, -2.8))); chair(g, -0.8, -1.8, Math.PI, '#1a1a22'); chair(g, 0.8, -1.8, Math.PI, '#1a1a22');
  g.add(new THREE.HemisphereLight('#bfd8ff', '#2a2f3a', 0.9)); lampLight(g, 0, 2.0, -2.6, '#7fd0ff', 18, 7);
}
// ---- MANAGER'S OFFICE
const OFF = newSet('office');
{ const g = OFF; room(g, 8, 8, 3.4, new THREE.MeshLambertMaterial({map: damask('#6a3a5a', '#7a4a6a')}), new THREE.MeshLambertMaterial({map: planks}), '#f4ecd8');
  OFF.d = desk(g, 0, -1.8, 0, '#5a3220', false); chair(g, 0, -2.7, 0, '#1a1a22');
  const ph = phoneObj(); ph.position.set(-0.4, 1.06, -1.6); g.add(ph); OFF.ph = ph;
  g.add(sh(at(box(0.5, 1.8, 1.4, M('#5a3a22')), -3.7, 0.9, -2))); for (let i = 0; i < 4; i++) g.add(sh(at(box(0.5, 0.35, 0.3, M(['#c0392b', '#2980b9', '#27ae60', '#f39c12'][i])), -3.6, 0.9 + i * 0.4, -2 + i * 0.05)));
  win(g, 2.2, 2.0, -3.88, 0, skyWin('#3a2a6a', '#8a5aa8', true), 2.4, 1.6); plant(g, 3.3, -3.3);
  g.add(new THREE.HemisphereLight('#fff0dc', '#3a2a24', 0.95)); keyLight(g, [1.6, 3.2, 2.4], [0, 0.6, -1.6]); lampLight(g, -0.8, 1.6, -1.9, '#ffd29a', 8, 5);
}
// ---- DANIEL'S APARTMENT (photos everywhere)
const APT = newSet('apt');
{ const g = APT; const photos = texCanvas(256, 128, (x, w, h) => { x.fillStyle = '#e8d8c0'; x.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { const a = (i * 37) % 230, b = (i * 53) % 100; x.save(); x.translate(a + 12, b + 12); x.rotate(((i % 5) - 2) * 0.08); x.fillStyle = '#ffffff'; x.fillRect(-12, -12, 30, 34); x.fillStyle = ['#1f8a5a', '#2a2a35', '#d4af37', '#c0394b', '#5a8aff'][i % 5]; x.fillRect(-9, -9, 24, 22); x.restore(); } x.strokeStyle = '#d0202a'; x.lineWidth = 2; x.beginPath(); x.moveTo(20, 20); x.lineTo(140, 80); x.lineTo(230, 30); x.stroke(); }, [2, 1]);
  room(g, 8, 8, 3.2, new THREE.MeshLambertMaterial({map: photos}), new THREE.MeshLambertMaterial({map: tiles('#c9b090', '#b89a78')}), '#e8dcc8');
  g.add(sh(at(box(1.8, 0.08, 1.1, M('#8a5a3a')), 0, 0.95, -1.4))); for (const [a, b] of [[-0.8, -0.45], [0.8, -0.45], [-0.8, 0.45], [0.8, 0.45]]) g.add(at(box(0.07, 0.95, 0.07, M('#4a2c18')), a, 0.47, -1.4 + b));
  for (let i = 0; i < 7; i++) g.add(at(box(0.2, 0.005, 0.15, M(['#fff', '#f6ecd8', '#fff6dd'][i % 3])), -0.6 + (i % 4) * 0.4, 1.0, -1.7 + Math.floor(i / 4) * 0.5));
  chair(g, 0, -2.3, 0, '#2f6f8a'); chair(g, 0, -0.4, Math.PI, '#2f6f8a');
  g.add(at(cyl(0.18, 0.25, 0.3, B('#ffd38a')), 0.7, 1.2, -1.7)); lampLight(g, 0.6, 1.6, -1.5, '#ffd8a0', 14, 6);
  g.add(new THREE.HemisphereLight('#fff0dc', '#2a2430', 0.75)); keyLight(g, [-1.6, 3.0, 2.4], [0, 0.6, -1.4], 40);
}
// ---- UNDERGROUND GARAGE
const GAR = newSet('garage');
{ const g = GAR; floor(g, 30, 30, M('#7a7f8a')); g.add(at(box(30, 0.3, 30, M('#5a5f6a')), 0, 3.2, 0));
  for (let x = -8; x <= 8; x += 4) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 5), M('#f4f0e8')); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.02, -2); g.add(l); }
  for (const [x, z] of [[-6, -6], [6, -6], [-6, 4], [6, 4]]) { g.add(sh(at(box(0.7, 3.2, 0.7, M('#9aa0aa')), x, 1.6, z))); g.add(at(box(0.72, 0.4, 0.72, M('#ffd23f')), x, 0.5, z)); }
  const car = new THREE.Group(); car.add(sh(at(box(1.9, 0.6, 4.2, M('#6a7a9a')), 0, 0.65, 0))); car.add(sh(at(box(1.7, 0.6, 2.2, M('#5a6a8a')), 0, 1.25, -0.2))); car.add(at(box(1.72, 0.45, 2.0, B('#3a4a6a')), 0, 1.27, -0.2));
  for (const [x, z] of [[-0.95, 1.4], [0.95, 1.4], [-0.95, -1.4], [0.95, -1.4]]) { const w = cyl(0.36, 0.36, 0.25, M('#111'), 18); w.rotation.z = Math.PI / 2; w.position.set(x, 0.36, z); car.add(w); }
  car.position.set(0, 0, -2); g.add(car); GAR.car = car;
  const bx = box(0.4, 0.25, 0.3, M('#d9a066')); bx.position.set(0.45, 1.0, -1.6); g.add(bx);
  for (const x of [-6, 0, 6]) { g.add(at(box(2.4, 0.08, 0.3, B('#e8f4ff')), x, 3.0, -2)); lampLight(g, x, 2.8, -2, '#dfefff', 12, 8); }
  g.add(new THREE.HemisphereLight('#cfe0ff', '#2a2f3a', 0.85));
}
function showSet(name) { for (const k in SETS) SETS[k].visible = k === name; }
const BGC = {ext: '#ffb8a8', lobby: '#1a1410', corridor: '#1a1410', room: '#1a1410', suite: '#1a1410', security: '#101420', office: '#1a1410', apt: '#1a1410', garage: '#101218'};
