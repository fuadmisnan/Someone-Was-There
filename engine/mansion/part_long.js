
// ================= LONG VIDEO shots (new angles; landscape-first) =================
const face = (fx, fz, tx, tz) => Math.atan2(tx - fx, tz - fz);
// clean single that never puts the listener in frame: camera sits between them, off to the side
function conv2(S, t, d, a, b, wide) {
  const who = curSpk(S, t); const [A, Bb] = who && SPK[who] === b.P ? [b, a] : who && SPK[who] === a.P ? [a, b] : [null, null];
  if (!A) { camMove(wide[0], wide[1], wide[2], wide[3], ease(t / d), wide[4] || 40); return; }
  const dx = Bb.x - A.x, dz = Bb.z - A.z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, f = Math.min(2.2, L * 0.55);
  const side = A === a ? 1 : -1, rx = -uz * side, rz = ux * side, drift = (t % 30) * 0.004;
  const sd = L < 2 ? 2.0 : 1.2; cam.position.set(A.x + ux * f + rx * sd, headY(A) + 0.1, A.z + uz * f + rz * sd + drift);
  cam.lookAt(A.x, headY(A) - 0.25, A.z); cam.fov = L < 2 ? 46 : 42; cam.updateProjectionMatrix();
}
function cardText(S, t, kind) {
  ACTIVE.draw2d = (tt, dd, SS) => {
    const a = Math.min(1, ease(tt / 0.5), (dd - tt) / 0.4); if (a <= 0) return;
    dim(0.5 * a); const p = SS.card.split('|'); const u = LAND ? 1 : 0.8, cy = LAND ? H * 0.44 : 860;
    o.save(); o.globalAlpha = a; o.textAlign = 'center'; o.lineJoin = 'round';
    if (kind === 'chap') {
      o.font = `700 ${46 * u}px Poppins`; o.fillStyle = '#ffd23f'; o.fillText(p[0], W / 2, cy - 70 * u);
      o.fillStyle = '#ffd23f'; o.fillRect(W / 2 - 90 * u, cy - 40 * u, 180 * u, 5 * u);
      o.font = `800 ${104 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(255,170,80,0.7)'; o.shadowBlur = 40; o.fillText(p[1], W / 2, cy + 70 * u);
    } else {
      o.font = `600 ${44 * u}px Poppins`; o.fillStyle = 'rgba(255,240,220,0.9)'; o.fillText('SOMEONE WAS THERE  PRESENTS', W / 2, cy - 150 * u);
      o.font = `800 ${128 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(255,80,120,0.75)'; o.shadowBlur = 50;
      o.fillText(p[0], W / 2, cy); o.fillStyle = '#ffd23f'; o.fillText(p[1], W / 2, cy + 140 * u);
    }
    o.restore(); };
}
// chapter cards over a slow drifting establishing view of that set
const CHAPV = {
  ext: () => { showSet('ext'); policeLights(0, EXT.pc); EXT.pc.forEach(p => { p.lr.intensity = 0; p.lb.intensity = 0; }); return [P(-8, 6, 10), P(-5, 5.5, 8), P(0, 4, -18), P(0, 4, -18)]; },
  hall: () => { showSet('hall'); return [P(1.6, 3.2, 12), P(1.2, 3.0, 10), P(0, 1.6, -12), P(0, 1.6, -12)]; },
  study: () => { studyBase(0, false); return [P(3.8, 3.2, 3.8), P(3.2, 3.0, 3.4), P(-1, 1.2, -2), P(-1, 1.2, -2)]; },
  evid: () => { showSet('evid'); return [P(-3, 2.8, 3), P(-2.4, 2.7, 2.4), P(0, 2, -4.8), P(0, 2, -4.8)]; },
  rail: () => { showSet('rail'); return [P(-1, 3.4, 12), P(0, 3.0, 9), P(3, 1, -6), P(4, 1, -6)]; },
  hotel: () => { showSet('hotel'); HOTEL.neon.color.set('#3fd0ff'); HOTEL.neon2.color.set('#7dff7a'); return [P(4, 2.8, 4), P(3.4, 2.6, 3.4), P(-1, 1.2, -3), P(-1, 1.2, -3)]; },
  kitchen: () => { showSet('kitchen'); KITCHEN.laptop.visible = false; return [P(3.8, 3, 4), P(3.2, 2.8, 3.4), P(-2.6, 1, 2.2), P(-2.6, 1, 2.2)]; },
};
for (const k in CHAPV) SH['Lchap_' + k] = (t, d, S) => { const [a, b, c, e] = CHAPV[k](); camMove(a, b, c, e, ease(t / d), 44); cardText(S, t, 'chap'); };
SH.Ltitle = (t, d, S) => { showSet('hall'); pose(FIFTH, {t, x: 0, z: -11.4, ry: 0});
  camMove(P(0, 2.0, 11), P(0, 2.0, 8), P(0, 1.7, -12), P(0, 1.7, -12), ease(t / d), 40); cardText(S, t, 'title'); };

// cold open: years later, Carter alone at the gate; the upstairs window is lit
function windowLit() { EXT.wins.forEach(w => { if (Math.abs(w.position.x + 1.45) < 0.1 && w.position.y > 5) w.material.color.set('#ffe9a8'); }); }
SH.L_cold_ext = (t, d) => { showSet('ext'); policeLights(0, EXT.pc); EXT.pc.forEach(p => { p.lr.intensity = 0; p.lb.intensity = 0; }); windowLit();
  pose(CARTER, {t, x: 0.8, z: 2, ry: Math.PI, hp: -0.25});
  pose(FIFTH, {t, x: -1.45, z: -15.9, y: 5.35, ry: 0, sc: 0.55});
  camMove(P(2.6, 1.3, 6.5), P(2.0, 1.5, 5.4), P(-0.5, 4.5, -16), P(-1.0, 5.2, -16), ease(t / d), 44); };
SH.L_call = (t, d, S) => { showSet('ext'); policeLights(t, EXT.pc);
  camMove(P(-6, 1.2, -2), P(-5.4, 1.3, -3), P(-3.6, 1.2, -6), P(-3.6, 1.3, -6), ease(t / d), 40);
  ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phone2d(tt, '911 EMERGENCY', 'THU · 23:42', talk(S, tt, 'EP') || tt > 0.5); };
SH.L_cold_hall = (t, d) => { showSet('hall'); pose(FIFTH, {t, x: 0.9, z: -10.5, ry: -0.2});
  camMove(P(-1.4, 1.1, 9), P(-1.2, 1.3, 4), P(0.8, 1.6, -10), P(0.9, 1.8, -10.5), ease(t / d), 38); };

// 1. locked room
SH.L_arrive = (t, d, S) => { showSet('ext'); policeLights(t, EXT.pc);
  const w = Math.min(1, t / (d * 0.9)); pose(CARTER, {t: t * 1.1, x: lerp(-2, -0.4, w), z: lerp(-2, -12.5, w), ry: Math.PI, walk: w < 1 ? 1 : 0});
  camMove(P(-5, 2.2, 3), P(-3.8, 2.6, -4), P(-1.5, 1.8, -6), P(0, 2.5, -16), ease(t / d), 46); };
SH.L_hall_walk = (t, d) => { showSet('hall');
  const w = Math.min(1, t / (d * 0.85)); const z = lerp(8, -10.6, ease(w)); pose(CARTER, {t: t * 1.1, x: 0, z, ry: Math.PI, walk: w < 1 ? 1 : 0});
  cam.position.set(0.7, 2.4, z + 3.6); cam.lookAt(0, 1.6, z - 6); cam.fov = 44; cam.updateProjectionMatrix(); };
SH.L_body_top = (t, d) => { studyBase(t);
  pose(VICTORIA, {t, x: 1.9, z: -0.4, ry: Math.PI / 2 + 0.2, lying: true, floorLie: true, closed: true});
  const a = 0.6 + t * 0.03; cam.position.set(1.9 + Math.cos(a) * 2.2, 3.3, -0.4 + Math.sin(a) * 2.2); cam.lookAt(1.9, 0.3, -0.4); cam.fov = 50; cam.updateProjectionMatrix(); };
SH.L_window = (t, d) => { studyBase(t);
  pose(CARTER, {t, x: -3.7, z: 1.3, ry: face(-3.7, 1.3, -4.9, 0.5), armR: 1.1, worry: 0.4});
  camMove(P(-2.2, 2.4, -1.6), P(-2.6, 2.3, -1.2), P(-4.8, 2.0, 0.6), P(-4.8, 2.0, 0.5), ease(t / d), 38); };
SH.L_desk = (t, d) => { studyBase(t);
  camMove(P(1.4, 1.35, -0.4), P(0.9, 1.3, -0.6), P(0.6, 1.15, -1.6), P(0.4, 1.15, -1.7), ease(t / d), 36); };
SH.L_fire = (t, d) => { studyBase(t);
  pose(CARTER, {t, x: 3.3, z: 0.6, ry: face(3.3, 0.6, 4.4, -0.5), hp: 0.45, worry: 0.5});
  camMove(P(2.2, 1.6, -2.2), P(2.5, 1.4, -1.9), P(4.3, 0.6, -0.5), P(4.3, 0.5, -0.5), ease(t / d), 40); };
SH.L_key = (t, d) => { showSet('hall');
  pose(RICHARD, {t, x: -1.2, z: -9.8, ry: 0.5, worry: 0.7, hp: 0.3, bob: true});
  pose(CARTER, {t, x: 0.6, z: -8.6, ry: face(0.6, -8.6, -1.2, -9.8), worry: 0.3});
  camMove(P(1.2, 2.2, -5.6), P(0.6, 2.2, -6.6), P(-1.2, 1.4, -9.8), P(-1.2, 1.9, -9.8), ease(t / d), 40); };

// 2. four people
SH.L_lineup2 = (t, d, S) => { showSet('hall');
  const L = [[RICHARD, -1.4, 0.0], [EMILY, -0.45, 0.3], [MARGARET, 0.45, 0.3], [THOMAS, 1.4, 0.0]];
  L.forEach(([p, x, z], i) => pose(p, {t, x, z, ry: 0.15, bob: true, worry: 0.3, blinks: [1 + i, 3.5 + i]}));
  pose(FIFTH, {t, x: -0.6, z: -11.6, ry: 0});
  const k = ease(t / d); camMove(P(-2.4, 2.4, 5.0), P(2.4, 2.4, 5.0), P(-0.8, 2.0, 0), P(0.8, 2.0, 0), k, 44);
  const l1 = S.lines[1]; let hi = -1; if (l1 && t >= l1.s) { const f = (t - l1.s) / (l1.e - l1.s); hi = f < 0.18 ? 0 : f < 0.36 ? 1 : f < 0.72 ? 2 : 3; }
  ACTIVE.post = () => { if (hi < 0) return; const names = ['RICHARD · HUSBAND', 'EMILY · DAUGHTER', 'MARGARET · HOUSEKEEPER', 'THOMAS REED · LAWYER'];
    o.save(); o.font = `800 ${LAND ? 50 : 56}px Montserrat, Poppins`; o.textAlign = 'left'; o.fillStyle = '#ffd23f'; o.lineWidth = 10; o.strokeStyle = '#0b0910';
    const y = LAND ? H * 0.14 : 300, x = LAND ? 80 : 60; o.strokeText(names[hi], x, y); o.fillText(names[hi], x, y); o.restore(); }; };
SH.L_dining2 = (t, d, S) => { showSet('dining');
  const r = {P: RICHARD, x: 1.0, z: -1.4, ry: face(1.0, -1.4, 0.2, 2.9), sit: true}, c = {P: CARTER, x: 0.2, z: 2.9, ry: face(0.2, 2.9, 1.0, -1.4)};
  actor(r, t, S, {worry: 0.6, hp: 0.15}); actor(c, t, S, {worry: 0.2});
  conv2(S, t, d, c, r, [P(-3.2, 2.4, 3.6), P(-2.8, 2.3, 3.0), P(0.5, 1.6, 0.5), P(0.5, 1.6, 0.5), 46]); };
SH.L_thomas_living = (t, d, S) => { showSet('living');
  const th = {P: THOMAS, x: 0.4, z: -1.5, ry: 0.25, sit: true, sitH: 0.62}, c = {P: CARTER, x: 2.4, z: 1.6, ry: face(2.4, 1.6, 0.4, -1.5)};
  actor(th, t, S, {worry: 0.4}); actor(c, t, S, {worry: 0.2});
  conv2(S, t, d, c, th, [P(-2.6, 2.4, 3.6), P(-2.2, 2.3, 3.2), P(1.2, 1.5, -0.2), P(1.2, 1.5, -0.2), 44]); };
SH.L_emily2 = (t, d, S) => { showSet('living');
  const e = {P: EMILY, x: -1.2, z: -3.3, ry: face(-1.2, -3.3, 0.6, -0.8)}, c = {P: CARTER, x: 0.6, z: -0.8, ry: face(0.6, -0.8, -1.2, -3.3)};
  const last = S.lines[S.lines.length - 1]; actor(e, t, S, {worry: last && t > last.s - 0.5 ? 1 : 0.4}); actor(c, t, S, {worry: 0.3});
  conv2(S, t, d, c, e, [P(2.8, 2.4, 1.6), P(2.4, 2.3, 1.2), P(-0.3, 1.7, -2), P(-0.3, 1.7, -2), 44]); };
SH.L_kitchen_m2 = (t, d, S) => { showSet('kitchen'); KITCHEN.laptop.visible = false;
  const m = {P: MARGARET, x: -1.6, z: -3.7, ry: face(-1.6, -3.7, 0.4, -1.6)}, c = {P: CARTER, x: 0.4, z: -1.6, ry: face(0.4, -1.6, -1.6, -3.7)};
  actor(m, t, S, {worry: 0.9}); actor(c, t, S, {worry: 0.5});
  conv2(S, t, d, c, m, [P(3.0, 2.5, 1.6), P(2.6, 2.4, 1.2), P(-0.6, 1.6, -2.6), P(-0.6, 1.6, -2.6), 42]); };

// 3. photograph
SH.L_photo2 = (t, d, S) => { studyBase(t, false);
  pose(CARTER, {t, x: -0.95, z: -2.75, ry: 0.35, armR: 1.1, worry: 0.4, hp: 0.35});
  camMove(P(-1.6, 2.2, 0.6), P(-1.3, 2.1, 0.2), P(0.3, 1.4, -1.8), P(0.4, 1.3, -1.85), ease(t / d), 40);
  const l1 = S.lines[1]; if (l1 && t > l1.s - 0.4) { const t0 = l1.s - 0.4; ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => photo2d(tt - t0, dd, SS, SS.lines[2] ? SS.lines[2].s - t0 - 0.6 : null,
    () => { figure2d(-100, -60, 1.25, '#b3263a', '#e0b85a', '#f3d3b8', true); figure2d(110, -80, 1.35, '#2f5a44', '#111', '#d9a57f'); }, 'My other|family.'); } };
SH.L_richard_window = (t, d, S) => { showSet('dining');
  const r = {P: RICHARD, x: 3.9, z: -1.5, ry: face(3.9, -1.5, 2.0, 0.2)}, c = {P: CARTER, x: 2.0, z: 0.2, ry: face(2.0, 0.2, 3.9, -1.5)};
  actor(r, t, S, {worry: 0.9}); actor(c, t, S, {worry: 0.3, armR: t < 3 ? 1.0 : 0});
  conv2(S, t, d, c, r, [P(-1.5, 2.3, 2.6), P(-1.2, 2.2, 2.2), P(3, 1.7, -0.7), P(3, 1.7, -0.7), 42]); };

// 4. time of death
SH.L_lab2 = (t, d, S) => { showSet('evid'); EVID.scr.material.color.set('#2affb4');
  pose(CARTER, {t, x: 1.9, z: -3.7, ry: face(1.9, -3.7, 0.6, -4.8), phoneR: true, worry: 0.6, bob: true, talk: false});
  camMove(P(3.4, 2.2, -1.2), P(3.0, 2.2, -1.5), P(1.9, 1.9, -3.7), P(1.9, 1.95, -3.75), ease(t / d), 40);
  if (S.lines[1] && t > S.lines[1].s - 0.5 && t < S.lines[1].e + 0.5) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phone2d(tt, 'CITY FORENSIC LAB', '02:04 AM', true); } };
SH.L_confess_hall = (t, d, S) => { showSet('hall');
  const r = {P: RICHARD, x: -1.4, z: -10.2, ry: face(-1.4, -10.2, 0.6, -8.8)}, c = {P: CARTER, x: 0.6, z: -8.8, ry: face(0.6, -8.8, -1.4, -10.2)};
  actor(r, t, S, {worry: 1}); actor(c, t, S, {worry: 0.4});
  conv2(S, t, d, c, r, [P(1.6, 2.2, -5), P(1.3, 2.2, -5.6), P(-0.4, 1.6, -10), P(-0.4, 1.6, -10), 44]); };
SH.L_note_lock = (t, d) => { studyBase(t, false);
  camMove(P(2.8, 1.3, 3.2), P(2.8, 1.3, 2.6), P(2.8, 1.2, 4.9), P(4.2, 0.6, -0.5), ease(t / d), 42); };

// 5. back door
SH.L_cctv_rear2 = (t, d, S) => { showSet('ext'); policeLights(0, EXT.pc); EXT.pc.forEach(p => { p.lr.intensity = 0; p.lb.intensity = 0; });
  const l2 = S.lines[2]; const half = l2 ? (l2.s + l2.e) / 2 : d / 2; let x, ry, vis = false;
  if (l2 && t >= l2.s - 0.2 && t < half) { const k = Math.min(1, (t - l2.s + 0.2) / 2.4); x = lerp(5.5, 9.5, k); ry = Math.PI / 2; vis = k < 1; }
  else if (l2 && t >= half) { const k = Math.min(1, (t - half) / 2.4); x = lerp(9.5, 5.5, k); ry = -Math.PI / 2; vis = k < 0.98; }
  pose(HOODED, {t: t * 1.2, x: x || 5.5, z: -13.6, ry: ry || 0, walk: 1, vis});
  camMove(P(11.5, 4.2, -9.5), P(11.5, 4.2, -9.5), P(8.5, 1.0, -15.5), P(8.5, 1.0, -15.5), 0, 50);
  ACTIVE.post = (tt) => { cctvFilter('CAM 07 · REAR ENTRANCE · RECOVERED', tt, 0); if (!l2 || tt < l2.s - 0.2) return; o.save(); o.fillStyle = '#ffd23f'; o.font = 'bold 54px "DejaVu Sans Mono"'; o.textAlign = 'right';
    o.fillText(tt < half ? '21:18:04' : '22:26:51', W - 50, LAND ? H * 0.2 : 260); o.restore(); }; };
SH.L_margaret_screen2 = (t, d, S) => { showSet('kitchen'); KITCHEN.laptop.visible = true;
  const m = {P: MARGARET, x: -0.6, z: 0.9, ry: Math.PI - 0.3}, c = {P: CARTER, x: 0.9, z: 1.1, ry: Math.PI + 0.3};
  actor(m, t, S, {worry: 1, hp: 0.3}); actor(c, t, S, {worry: 0.5, hp: 0.25});
  camMove(P(0.6, 1.9, -1.6), P(0.4, 1.95, -1.3), P(0.1, 2.0, 1.0), P(0, 2.05, 1.0), ease(t / d), 44); };

// 6. lawyer
SH.L_board = (t, d, S) => { showSet('evid'); EVID.scr.material.color.set('#ffd23f');
  pose(CARTER, {t, x: 1.7, z: -3.8, ry: Math.PI + 0.5, armR: t > 2 ? 1.2 : 0, worry: 0.5});
  camMove(P(-2.4, 2.4, -2.2), P(-2.0, 2.3, -2.6), P(0, 2.2, -4.8), P(0.3, 2.2, -4.8), ease(t / d), 46);
  const l2 = S.lines[2]; if (l2 && t > l2.s - 0.3) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => note2d(tt - (l2.s - 0.3), 'APPROVED BY:|Thomas Reed|x 214 transfers'); } };
SH.L_rail2 = (t, d, S) => { showSet('rail');
  pose(CARTER, {t, x: 2.1, z: -1.5, ry: face(2.1, -1.5, 5.0, -3), hp: 0.2});
  camMove(P(1.0, 2.0, 3.4), P(1.6, 1.9, 2.2), P(4.6, 1.2, -2.4), P(4.8, 1.2, -2.8), ease(t / d), 46);
  const l2 = S.lines[2]; if (l2 && t > l2.s + 0.5) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => note2d(tt - l2.s - 0.5, 'She knew|everything.|I had no choice.'); } };
SH.L_hotel_t2 = (t, d, S) => { showSet('hotel'); HOTEL.neon.color.set('#ff4fd8'); HOTEL.neon2.color.set('#3fd0ff');
  const th = {P: THOMAS, x: -2.0, z: -3.6, ry: face(-2.0, -3.6, 0, 1.1)}, c = {P: CARTER, x: 0, z: 1.1, ry: Math.PI, sit: true};
  actor(th, t, S, {worry: 0.9}); actor(c, t, S, {worry: 0.3});
  conv2(S, t, d, c, th, [P(3.2, 2.6, 2.4), P(2.8, 2.5, 2.0), P(-1, 1.6, -1.4), P(-1, 1.6, -1.4), 44]); };
SH.L_fifth_hint2 = (t, d) => { showSet('hall'); pose(FIFTH, {t, x: -0.9, z: -11.6, ry: 0.15});
  camMove(P(1.8, 1.0, 6), P(1.2, 1.2, 1), P(-0.9, 1.6, -12), P(-0.9, 1.6, -12), ease(t / d), 38); };

// 7. son
SH.L_daniel2 = (t, d, S) => { showSet('hotel'); HOTEL.neon.color.set('#3fd0ff'); HOTEL.neon2.color.set('#7dff7a');
  const dn = {P: DANIEL, x: 2.9, z: -1.5, ry: face(2.9, -1.5, 0, 1.1), sit: true, sitH: 0.62}, c = {P: CARTER, x: 0, z: 1.1, ry: face(0, 1.1, 2.9, -1.5)};
  actor(dn, t, S, {worry: 0.1, smile: !talk(S, t, 'DN')}); actor(c, t, S, {worry: 0.4});
  conv2(S, t, d, c, dn, [P(-2.6, 2.6, 3.4), P(-2.2, 2.5, 3.0), P(1.2, 1.5, 0), P(1.2, 1.5, 0), 44]); };

// 8. housekeeper
SH.L_tea2 = (t, d, S) => { showSet('kitchen'); KITCHEN.laptop.visible = false;
  const m = {P: MARGARET, x: -3.5, z: 2.2, ry: face(-3.5, 2.2, -0.7, 2.9), sit: true}, c = {P: CARTER, x: -0.7, z: 2.9, ry: face(-0.7, 2.9, -3.5, 2.2)};
  const big = S.lines[4] && t > S.lines[4].s - 0.3; actor(m, t, S, {worry: big ? 1 : 0.5}); actor(c, t, S, {worry: 0.5});
  conv2(S, t, d, m, c, [P(-0.2, 3.4, 5.2), P(-0.6, 3.2, 4.6), P(-2.6, 1.4, 2.2), P(-2.6, 1.4, 2.2), 42]); };

// 9. voice
SH.L_audio2 = (t, d, S) => { showSet('evid'); EVID.scr.material.color.set('#2affb4');
  const c = {P: CARTER, x: 0, z: -1.6, ry: Math.PI, sit: true}; actor(c, t, S, {worry: 0.7, hp: 0.1});
  camMove(P(1.6, 1.9, -3.9), P(1.3, 1.95, -3.6), P(0, 1.9, -1.6), P(0, 1.95, -1.6), ease(t / d), 40);
  const l2 = S.lines[2]; if (l2 && t > l2.s - 1.0) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => waveform2d(tt, talk(SS, tt, 'EP')); } };
SH.L_emily_board = (t, d, S) => { showSet('evid'); EVID.scr.material.color.set('#123');
  const e = {P: EMILY, x: -1.0, z: -3.8, ry: face(-1.0, -3.8, 1.2, -1.6)}, c = {P: CARTER, x: 1.2, z: -1.6, ry: face(1.2, -1.6, -1.0, -3.8)};
  actor(e, t, S, {worry: 1}); actor(c, t, S, {worry: 0.6});
  conv2(S, t, d, c, e, [P(3.2, 2.4, 0.4), P(2.8, 2.3, 0), P(0, 1.7, -2.6), P(0, 1.7, -2.6), 44]); };

// 10. fifth person
SH.L_hotel_empty2 = (t, d, S) => { showSet('hotel'); HOTEL.neon.color.set('#7dff7a'); HOTEL.neon2.color.set('#ff4fd8');
  camMove(P(-3.6, 2.4, 3.6), P(-2.8, 2.2, 2.6), P(3.2, 0.8, -2.5), P(3.2, 0.7, -2.5), ease(t / d), 44);
  const l2 = S.lines[2]; if (l2 && t > l2.s - 0.3) { const t0 = l2.s - 0.3; ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => photo2d(tt - t0, dd, SS, 3.4,
    () => { figure2d(-200, -40, 0.85, '#b3263a', '#e0b85a', '#f3d3b8', true); figure2d(-70, -20, 0.8, '#2c3e66', '#c9c9c9', '#ecc9ad'); figure2d(60, -30, 0.85, '#25b3a0', '#8a3b22', '#f3d0b0', true); figure2d(190, -50, 0.9, '#2f5a44', '#111', '#d9a57f'); },
    'One of us|was never meant|to be here.'); } };
SH.L_cctv_hall2 = (t, d, S) => { showSet('hall');
  const l2 = S.lines[2]; const n = l2 && t > l2.e + 0.4 ? 5 : 4;
  [RICHARD, EMILY, MARGARET, THOMAS].forEach((p, i) => pose(p, {t: t * 1.3, x: (i % 2 ? -0.5 : 0.5), z: 4 - i * 2.4 - t * 0.25, ry: Math.PI, walk: 1}));
  pose(FIFTH, {t, x: -0.7, z: -11.4, ry: 0, vis: n >= 5});
  camMove(P(-1.9, 3.3, 8), P(-1.9, 3.3, 8), P(0.2, 0.6, -6), P(0.2, 0.6, -6), 0, 56);
  ACTIVE.post = (tt) => { cctvFilter('CAM 02 · STUDY CORRIDOR · RESTORED', tt, 0); o.save(); o.font = `800 ${LAND ? 70 : 90}px Montserrat, Poppins`; o.textAlign = 'right'; o.fillStyle = n >= 5 ? '#ff4d4d' : '#ffd23f'; o.fillText(`PERSONS: ${n}`, W - 50, LAND ? H * 0.2 : 300); o.restore(); }; };
SH.L_fifth2 = (t, d, S) => { showSet('hall');
  const k = ease(t / d); pose(FIFTH, {t, x: 0, z: -10.2, ry: 0});
  camMove(P(-1.6, 0.7, 2), P(-0.3, 1.9, -6.5), P(0, 1.8, -10.2), P(0, 2.4, -10.2), k, lerp(44, 30, k)); };
SH.L_epilogue = (t, d) => { showSet('ext'); policeLights(0, EXT.pc); EXT.pc.forEach(p => { p.lr.intensity = 0; p.lb.intensity = 0; p.r.material.color.set('#5a1010'); p.b.material.color.set('#1a2a5a'); }); windowLit();
  pose(FIFTH, {t, x: -1.45, z: -15.9, y: 5.35, ry: 0, sc: 0.55});
  const k = ease(t / d); camMove(P(5, 1.6, 8), P(0, 4.6, -9), P(-0.5, 3.2, -16), P(-1.45, 5.8, -16), k, lerp(46, 28, k)); };
