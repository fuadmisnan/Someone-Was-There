// ---------- people
function person(opt) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const skin = M(opt.skin || '#f1c9a1'), top = M(opt.top), pants = M(opt.pants || '#2b2a35'), shoe = M(opt.shoe || '#1e1c22');
  const hips = new THREE.Group(); hips.position.y = 0.95; body.add(hips);
  const torso = opt.gown ? new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.5, 1.25, 16), top) : cap(0.38, 0.5, top);
  torso.position.y = opt.gown ? 0.5 : 0.55; hips.add(torso);
  const headG = new THREE.Group(); headG.position.y = 1.55; hips.add(headG);
  const neck = cyl(0.13, 0.15, 0.25, skin); neck.position.y = -0.38; headG.add(neck);
  const head = sph(0.46, skin); headG.add(head);
  const hc = opt.hairColor || '#2a2026';
  if (opt.hair === 'short' || opt.hair === 'bun') { const h = new THREE.Mesh(new THREE.SphereGeometry(0.48, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.42), M(hc)); h.rotation.x = -0.35; headG.add(h); }
  if (opt.hair === 'bun') { const b = sph(0.2, M(hc)); b.position.set(0, 0.25, -0.42); headG.add(b); }
  if (opt.hair === 'white') {
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.475, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.3), M('#e9e6e2')); h.rotation.x = -0.5; headG.add(h);
    for (const sx of [-1, 1]) { const t = sph(0.17, M('#ecebe8')); t.position.set(sx * 0.4, 0.05, -0.12); headG.add(t); }
  }
  if (opt.hair === 'cap') {
    const c = cyl(0.47, 0.49, 0.28, M('#1b1e2a')); c.position.y = 0.3; headG.add(c);
    const br = box(0.6, 0.04, 0.35, M('#14161f')); br.position.set(0, 0.18, 0.5); headG.add(br);
    const badge = box(0.14, 0.1, 0.02, B('#d9b54a')); badge.position.set(0, 0.32, 0.48); headG.add(badge);
  }
  if (opt.hair === 'long') {
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.48, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.45), M(hc)); h.rotation.x = -0.3; headG.add(h);
    const back = box(0.86, 1.05, 0.3, M(hc)); back.position.set(0, -0.32, -0.26); headG.add(back);
    for (const sx of [-1, 1]) { const st = box(0.16, 0.9, 0.3, M(hc)); st.position.set(sx * 0.42, -0.3, -0.02); headG.add(st); }
  }
  if (opt.hat) { const c = cyl(0.36, 0.42, 0.34, M(opt.hat), 20); c.position.y = 0.48; headG.add(c); const br = cyl(0.72, 0.72, 0.04, M(opt.hat), 24); br.position.y = 0.33; headG.add(br); const band = cyl(0.425, 0.425, 0.08, M('#1a1410'), 20); band.position.y = 0.36; headG.add(band); }
  if (opt.hood) { const hd = new THREE.Mesh(new THREE.SphereGeometry(0.56, 24, 18, Math.PI / 2 + 0.8, Math.PI * 2 - 1.6), M(opt.top, {side: THREE.DoubleSide})); hd.position.set(0, 0.03, -0.03); headG.add(hd); }
  if (opt.coat) { const ct = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.66, 1.45, 18), M(opt.coat)); ct.position.y = 0.2; hips.add(ct);
    const col = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.09, 8, 18), M(opt.coat)); col.rotation.x = Math.PI / 2; col.position.y = 1.02; hips.add(col); }
  if (opt.skirt) { const sk = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.62, 0.95, 18), M(opt.skirt)); sk.position.y = -0.15; hips.add(sk); }
  if (opt.apron) { const ap = box(0.62, 1.05, 0.05, M('#f7f3ea')); ap.position.set(0, 0.2, 0.44); hips.add(ap); }
  if (opt.tie) { const sc = box(0.3, 0.12, 0.04, M('#f4f4f4')); sc.position.set(0, 0.98, 0.36); hips.add(sc); const tie = box(0.11, 0.5, 0.03, M(opt.tie)); tie.position.set(0, 0.68, 0.4); hips.add(tie); }
  const face = new THREE.Group(); face.position.z = 0.44; headG.add(face); face.visible = !opt.faceless;
  const ink = B('#1b1620');
  const eyes = [-0.16, 0.16].map(x => { const e = sph(0.05, ink, 12, 10); e.scale.set(1, 1.35, 0.5); e.position.set(x, 0.02, 0); face.add(e); return e; });
  const brows = [-0.17, 0.17].map(x => { const b = box(0.19, 0.035, 0.03, M(opt.white ? '#d8d6d2' : '#1b1620')); b.position.set(x, 0.17, -0.01); face.add(b); return b; });
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.017, 6, 16, Math.PI * 0.8), ink); mouth.position.set(0, -0.21, -0.02); mouth.rotation.z = Math.PI * 1.1; face.add(mouth);
  const mouthO = sph(0.05, B('#3a1a22'), 12, 8); mouthO.scale.set(1.2, 0.2, 0.4); mouthO.position.set(0, -0.2, 0.01); face.add(mouthO);
  const arms = [-1, 1].map(sx => {
    const sg = new THREE.Group(); sg.position.set(sx * 0.48, 1.2, 0); hips.add(sg);
    const a = cap(0.13, 0.62, top); a.position.y = -0.42; sg.add(a);
    const hnd = sph(0.12, skin); hnd.position.y = -0.85; sg.add(hnd);
    sg.rotation.z = sx * 0.08; return sg;
  });
  const legs = [-1, 1].map(sx => {
    const lg = new THREE.Group(); lg.position.set(sx * 0.2, 0.05, 0); hips.add(lg);
    const l = cap(0.15, 0.55, opt.gown ? skin : pants); l.position.y = -0.45; lg.add(l);
    const s = box(0.24, 0.14, 0.38, shoe); s.position.set(0, -0.9, 0.08); lg.add(s);
    return lg;
  });
  if (opt.glasses) { for (const x of [-0.16, 0.16]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.018, 6, 18), B('#1a1a1a')); r.position.set(x, 0.02, 0.04); face.add(r); } face.add(at(box(0.12, 0.02, 0.02, B('#1a1a1a')), 0, 0.04, 0.04)); }
  if (opt.extra) opt.extra(hips, arms, headG);
  const P = {g, body, hips, headG, eyes, brows, mouth, mouthO, arms, legs, opt};
  sh(g, opt.shadow !== false);
  g.scale.setScalar(opt.scale || 1);
  scene.add(g); return P;
}
function pose(P, s = {}) {
  const t = s.t || 0, wk = s.walk || 0;
  P.g.visible = s.vis !== false; P.g.scale.setScalar((P.opt.scale || 1) * (s.sc || 1));
  P.g.position.set(s.x || 0, s.y || 0, s.z || 0); P.g.rotation.set(0, s.ry || 0, 0);
  P.body.rotation.set(0, 0, 0); P.body.position.set(0, 0, 0);
  if (s.lying) { P.body.rotation.x = -Math.PI / 2; P.body.position.set(0, s.floorLie ? 0.4 : 1.05, 1.6); }
  const ph = t * 7.5;
  P.legs[0].rotation.x = Math.sin(ph) * 0.55 * wk; P.legs[1].rotation.x = -Math.sin(ph) * 0.55 * wk;
  P.hips.position.y = 0.95 + Math.abs(Math.cos(ph)) * 0.05 * wk + (s.bob ? 0.015 * Math.sin(t * 2.2) : 0);
  P.arms[0].rotation.set(-Math.sin(ph) * 0.4 * wk, 0, -0.08); P.arms[1].rotation.set(Math.sin(ph) * 0.4 * wk, 0, 0.08);
  if (s.sit) { P.legs.forEach(l => { l.rotation.x = -1.45; }); P.hips.position.y = s.sitH || 0.55; }
  if (s.floor) { P.legs.forEach(l => { l.rotation.x = -1.5; }); P.hips.position.y = 0.18; }
  if (s.armR !== undefined) P.arms[1].rotation.x = -s.armR;
  if (s.armL !== undefined) P.arms[0].rotation.x = -s.armL;
  if (s.phoneR) { P.arms[1].rotation.set(-2.6, 0, 0.55); }
  if (s.reach) { P.arms[1].rotation.x = -1.4 * s.reach; P.arms[0].rotation.x = -1.2 * s.reach; }
  P.headG.rotation.set(s.hp || 0, s.hy || 0, s.hr || 0);
  const w = s.worry || 0;
  P.brows[0].rotation.z = 0.38 * w; P.brows[1].rotation.z = -0.38 * w; P.brows.forEach(b => b.position.y = 0.17 + 0.03 * w);
  let bl = 1; for (const bt of (s.blinks || [])) { const d = Math.abs(t - bt); if (d < 0.09) bl = Math.min(bl, d / 0.09); }
  if (s.closed) bl = 0.08;
  P.eyes.forEach((e, i) => { e.scale.y = 1.35 * Math.max(0.08, bl); e.position.x = (i ? 1 : -1) * 0.16 + (s.ex || 0); e.position.y = 0.02 + (s.ey || 0); });
  const talk = s.talk ? Math.max(0, Math.sin(t * 17) * 0.5 + 0.5) : 0;
  P.mouth.visible = talk < 0.25; P.mouthO.visible = talk >= 0.25; P.mouthO.scale.y = 0.2 + talk * 0.9;
  P.mouth.rotation.z = s.smile ? Math.PI * 1.1 : Math.PI * 0.1;
}
