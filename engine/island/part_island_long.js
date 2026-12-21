
// ================= LONG VIDEO (16:9, new staging) =================
function cardText(S, t, kind) {
  ACTIVE.draw2d = (tt, dd, SS) => { const a = Math.min(1, ease(tt / 0.5), (dd - tt) / 0.4); if (a <= 0) return;
    dim(0.5 * a); const p = SS.card.split('|'); const u = LAND ? 1 : 0.8, cy = LAND ? H * 0.44 : 860;
    o.save(); o.globalAlpha = a; o.textAlign = 'center';
    if (kind === 'chap') { o.font = `700 ${46 * u}px Poppins`; o.fillStyle = '#7fe0d0'; o.fillText(p[0], W / 2, cy - 70 * u); o.fillRect(W / 2 - 90 * u, cy - 40 * u, 180 * u, 5 * u);
      o.font = `800 ${104 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(80,220,255,0.7)'; o.shadowBlur = 40; o.fillText(p[1], W / 2, cy + 70 * u); }
    else { o.font = `600 ${44 * u}px Poppins`; o.fillStyle = 'rgba(255,245,230,0.9)'; o.fillText('SOMEONE WAS THERE  PRESENTS', W / 2, cy - 150 * u);
      o.font = `800 ${110 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(80,220,255,0.8)'; o.shadowBlur = 50; o.fillText(p[0], W / 2, cy); o.fillStyle = '#ffd23f'; o.fillText(p[1], W / 2, cy + 130 * u); }
    o.restore(); }; }
const CHAPV = {
  sea: (t) => { seaScene(t); return [P(30, 14, 30), P(24, 10, 24), P(0, 2, 0), P(4, 6, -40)]; },
  forest: (t) => { showSet('forest'); return [P(0.5, 1.6, 14), P(0.4, 1.7, 9), P(0, 1.6, -10), P(0, 1.8, -12)]; },
  station: (t) => { showSet('station'); return [P(4.4, 2.9, 3.6), P(3.6, 2.8, 3.6), P(-1, 1.2, -3), P(-1, 1.2, -3)]; },
  beach: (t) => { showSet('beach'); beachMood('storm'); BG_OVR = BG_SKY; return [P(0, 1.4, 4), P(0, 1.6, 2), P(0, 2, -30), P(0, 2.4, -30)]; },
  office: (t) => { showSet('office'); return [P(-3, 2.8, 3.4), P(-2.6, 2.7, 3.0), P(0.6, 1.4, -2.6), P(0.6, 1.4, -2.6)]; },
  apt: (t) => { showSet('apt'); return [P(-2.4, 2.4, 2.8), P(-1.8, 2.2, 2.2), P(1, 1.4, -10), P(1, 1.6, -10)]; },
};
for (const k in CHAPV) SH['Lchap_' + k] = (t, d, S) => { const [a, b, c, e] = CHAPV[k](t); camMove(a, b, c, e, ease(t / d), 46); cardText(S, t, 'chap'); };

SH.L_cold = (t, d, S) => { seaScene(t); SEA.boat.visible = false; camMove(P(-40, 6, 40), P(-25, 4, 20), P(10, 14, -120), P(10, 18, -120), ease(t / d), 30); };
SH.Ltitle = (t, d, S) => { seaScene(t); camMove(P(-6, 2.2, 14), P(-5, 2.0, 12), P(6, 12, -120), P(8, 14, -120), ease(t / d), 40); cardText(S, t, 'title'); };
SH.L_crew = (t, d, S) => { seaScene(t); const R_ = ROW(); const l1 = S.lines[1];
  if (t < l1.s) { const C = CREW(); crewPose(t, S, C); camMove(P(-9, 4, -12), P(-6, 3.2, -8), P(0, 2, 0), P(0, 2.4, -1), ease(t / l1.s), 40); LBL_(t, [[2, 'DANIEL CARTER · DOCUMENTARY FILMMAKER']]); return; }
  if (t < l1.e + 0.3) { R_.forEach(p => actor(p, t, S, {smile: true})); const k = Math.min(1, (t - l1.s) / (l1.e - l1.s)), i = Math.min(3, Math.floor(k * 4)) + 1, zz = R_[i].z, y0 = R_[0].y;
    camMove(P(4.6, y0 + 2.2, zz + 0.6), P(4.6, y0 + 2.2, zz + 0.6), P(0.6, y0 + 2.0, zz), P(0.6, y0 + 2.0, zz), 0, 34); const nm = ['', 'CAPT. JAMES MILLER', 'DR. SARAH COLLINS · BIOLOGIST', 'MARCUS REED · PHOTOGRAPHER', 'EMILY BROOKS · MED STUDENT'][i]; ACTIVE.draw2d = () => lab(nm); return; }
  const C = CREW(); crewPose(t, S, C); camMove(P(12, 6, 6), P(14, 8, 8), P(0, 1.5, -1), P(0, 1.5, -1), ease((t - l1.e) / 5), 40); };
function LBL_(t, spec) { ACTIVE.draw2d = () => labT(t, spec); }
SH.L_dead = (t, d, S) => { seaScene(t); const C = CREW(); crewPose(t, S, C, {j: {worry: 0.7}, m: {worry: 0.8, armR: 0.8}, s: {worry: 0.4}});
  if (t < S.lines[1].s - 0.2) camMove(P(2.6, 2.6, -1.0), P(2.4, 2.4, 0.4), P(0, 1.2, 2.8), P(0, 1.2, 2.8), ease(t / 3.5), 44);
  else if (t < S.lines[4].s - 0.2) { const f = S.lines[3].s + 0.8; if (inL(S, t, 1) || inL(S, t, 2)) closeOn(C.m, t, 0, 3.8, 40); else { closeOn(C.m, t, 0.6, 3.8, 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => navMap(tt - f); } }
  else if (t < S.lines[5].s - 0.2) closeOn(C.s, t, -0.6, 3.8, 40);
  else if (t < S.lines[6].s - 0.2) camMove(P(-1.4, 3.6, 4.5), P(-1.0, 3.4, 3.6), P(4, 6, -120), P(9, 12, -120), ease((t - S.lines[5].s) / 4), 34);
  else closeOn(C.j, t, 0.4, 4.0, 40); };
SH.L_ashore = (t, d, S) => { showSet('beach'); BG_OVR = BG_SKY; const l1 = S.lines[1];
  if (t < l1.s - 0.2) { const k = Math.min(1, t / l1.s); [[JAMES, 0.4], [DANIEL, 1.4], [SARAH, -0.6], [MARCUS, 2.4], [EMILY, -1.6]].forEach(([P_, x], i) => pose(P_, {t: t * 1.1 + i * 0.3, x, z: lerp(-9.5, -5.5, k) + (i % 2) * 0.6, ry: 0, walk: k < 1 ? 1 : 0}));
    camMove(P(1, 3, 2), P(0.5, 2.6, 0.5), P(0, 1, -8), P(0, 4, 14), ease(t / l1.s), 44); LBL_(t, [[fr(S, 0, 0.55), 'SMOKE IN THE TREES']]); return; }
  const j = {P: JAMES, x: 0.4, z: -4.6, ry: Math.PI * 0.9}, e = {P: EMILY, x: -1.2, z: -4.0, ry: Math.PI}, m = {P: MARCUS, x: 2.0, z: -3.6, ry: face(2.0, -3.6, -1.2, -4.0)};
  actor(j, t, S); actor(e, t, S, {hp: inL(S, t, 2) ? 0.5 : 0}); actor(m, t, S); pose(DANIEL, {t, x: 1.2, z: -2.8, ry: Math.PI}); pose(SARAH, {t, x: -0.4, z: -2.6, ry: Math.PI});
  if (inL(S, t, 2)) camMove(P(-1.4, 1.2, -1.4), P(-1.3, 1.0, -2.0), P(-1.4, 0, -5.6), P(-1.3, 0, -6.2), ease((t - S.lines[2].s) / 3), 44);
  else conv3(S, t, d, j, m, [P(5, 2.4, -1), P(5, 2.4, -1), P(0.6, 1.6, -4), P(0.6, 1.6, -4), 44], 0.5, -0.5); };
SH.L_cabin = (t, d, S) => { const l1 = S.lines[1];
  if (t < l1.s - 0.2) { showSet('forest'); const k = Math.min(1, t / 6); [[JAMES, -8.2], [DANIEL, -7.2], [SARAH, -9.0]].forEach(([P_, x], i) => pose(P_, {t: t * 1.1 + i * 0.3, x, z: lerp(-2, -8.2, k) + i * 0.5, ry: Math.PI, walk: k < 1 ? 1 : 0}));
    camMove(P(-3.6, 2.4, -5), P(-4.6, 2.2, -6), P(-8, 1.6, -12), P(-8, 1.8, -12), ease(t / l1.s), 46); return; }
  showSet('cabin'); const s = {P: SARAH, x: 0.0, z: -0.5, ry: 0, }; pose(DANIEL, {t, x: -2.4, z: 1.8, ry: Math.PI * 0.75}); pose(JAMES, {t, x: 2.4, z: 1.8, ry: face(2.4, 1.8, 0, -0.5)}); pose(MARCUS, {t, x: 2.8, z: -1.2, ry: -Math.PI / 2}); pose(EMILY, {t, x: -2.6, z: -1.6, ry: 0.4});
  if (t < S.lines[2].s - 0.2) { actor(s, t, S, {hp: 0.5}); camMove(P(0.4, 2.8, 2.7), P(-0.6, 2.4, 2.4), P(1.6, 1.0, -2.4), P(-0.2, 0.1, 0.3), ease((t - l1.s) / (l1.e - l1.s)), 46); LBL_(t, [[fr(S, 1, 0.2), 'AN OLD RADIO'], [fr(S, 1, 0.75), 'PHOTOGRAPHS']]); }
  else { s.ry = face(0, -0.5, 2.4, 1.8); actor(s, t, S, {armR: 0.9}); closeOn(s, t, -0.6, 3.8, 40); const f = S.lines[2].s + 0.2;
    ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { photo2d(tt - f, dd, S, null, () => { oldPhoto(true); if (tt > S.lines[3].s) { o.strokeStyle = '#ff3a50'; o.lineWidth = 7; o.beginPath(); o.arc(-125, -20, 95, 0, 7); o.stroke(); } }, ''); big(tt > S.lines[3].s ? 'THE CAPTAIN\'S JACKET' : '~20 YEARS OLD'); }; } };
SH.L_jphoto = (t, d, S) => { showSet('cabin'); const j = {P: JAMES, x: 2.0, z: 1.2, ry: face(2.0, 1.2, -1.0, -0.6)}, s = {P: SARAH, x: -1.0, z: -0.6, ry: face(-1.0, -0.6, 2.0, 1.2)};
  actor(j, t, S, {worry: 1, armR: t < 7 ? 0.8 : 0}); actor(s, t, S, {worry: 0.6}); pose(DANIEL, {t, x: -2.4, z: 1.8, ry: Math.PI * 0.75, worry: 0.6});
  if (inL(S, t, 2)) camMove(P(0.6, 2.2, 2.4), P(0.9, 2.1, 2.2), P(2.0, 1.6, 1.0), P(2.0, 1.4, 1.0), ease((t - S.lines[2].s) / 4), 34);
  else conv3(S, t, d, j, s, [P(0, 2.6, 2.6), P(0, 2.6, 2.6), P(0.5, 1.8, 0.3), P(0.5, 1.8, 0.3), 46], 1.2, -1.2); };
SH.L_rope = (t, d, S) => { showSet('beach'); beachMood(t < 6 ? 'sunset' : 'storm'); BG_OVR = BG_SKY; BCH.prints.visible = false;
  pose(JAMES, {t, x: 1.6, z: -7.6, ry: Math.PI, worry: 1, armR: t > 6 ? 1 : 0}); pose(DANIEL, {t, x: 3.4, z: -5.8, ry: Math.PI + 0.3, worry: 0.8}); pose(SARAH, {t, x: -0.4, z: -5.6, ry: Math.PI - 0.2, worry: 0.8}); pose(MARCUS, {t, x: 0.8, z: -4.6, ry: Math.PI}); pose(EMILY, {t, x: -1.6, z: -4.8, ry: Math.PI});
  if (t < 6) camMove(P(3.2, 0.6, -6.6), P(2.8, 0.5, -7.0), P(2.2, 0.4, -8.6), P(2.0, 0.3, -9.2), ease(t / 6), 40); else camMove(P(-6, 4, -2), P(-5, 4.4, -1), P(1, 1, -8), P(1, 1, -8), ease((t - 6) / 5), 44);
  LBL_(t, [[fr(S, 0, 0.6), 'THE ROPE WAS CUT'], [6.3, 'STRANDED']]); };
SH.L_six = (t, d, S) => { showSet('forest'); forestNight(true); BG_OVR = BG_SKY; const l2 = S.lines[2]; FOR.six.visible = t > l2.s - 0.3;
  pose(DANIEL, {t, x: -8.2, z: t < S.lines[1].s ? -10.6 : -9.5, ry: 0, worry: 0.9, armR: t > S.lines[1].s ? 0.9 : 0, vis: t > 3});
  if (t < l2.s - 0.2) camMove(P(-13, 2, -4), P(-12, 2.2, -5), P(-8, 1.4, -10), P(-8, 1.6, -10), ease(t / l2.s), 42);
  else camMove(P(-5.6, 3.2, -6.0), P(-6.0, 3.6, -6.4), P(-8, 0, -9.0), P(-8, 0, -8.6), ease((t - l2.s) / 5), 50);
  LBL_(t, [[fr(S, 0, 0.1), '2:00 AM'], [fr(S, 2, 0.4), 'SIX SETS OF FOOTPRINTS'], [fr(S, 2, 0.88), 'FIVE OF US']]); };
SH.L_tree = (t, d, S) => { showSet('forest'); const j = {P: JAMES, x: -0.6, z: 1.6, ry: Math.PI}, m = {P: MARCUS, x: 2.4, z: 0.8, ry: face(2.4, 0.8, 3.4, -1.4)}, s = {P: SARAH, x: 0.8, z: 0.2, ry: face(0.8, 0.2, -0.6, 1.6)};
  pose(DANIEL, {t, x: 1.4, z: 2.6, ry: Math.PI * 0.9, worry: 0.5}); pose(EMILY, {t, x: -1.6, z: 2.8, ry: Math.PI * 0.9});
  if (t < S.lines[1].s - 0.2) { const k = Math.min(1, t / 4); [j, m, s].forEach((p, i) => pose(p.P, {t: t * 1.1 + i * 0.2, x: p.x, z: lerp(p.z + 6, p.z, k), ry: Math.PI, walk: k < 1 ? 1 : 0, talk: i === 0 && talk(S, t, 'J')})); camMove(P(0.5, 1.8, -6), P(0.4, 1.8, -5), P(0, 1.8, 6), P(0, 1.8, 3), ease(t / 4), 44); return; }
  actor(j, t, S, {worry: 0.8}); actor(m, t, S, {armR: inL(S, t, 1) ? 0.9 : 0}); j.ry = face(-0.6, 1.6, 0.8, 0.2); actor(j, t, S, {worry: 0.8}); actor(s, t, S, {worry: 0.6});
  if (t < S.lines[2].s - 0.2) closeOn(m, t, -0.6, 3.8, 40);
  else if (t < S.lines[3].s - 0.2) camMove(P(2.0, 1.9, 1.6), P(2.9, 1.8, 0.9), P(3.4, 1.7, -1.4), P(3.4, 1.7, -1.4), ease((t - S.lines[2].s) / 5), 36);
  else conv3(S, t, d, s, j, [P(4, 2.4, 4), P(4, 2.4, 4), P(0, 1.8, 0.9), P(0, 1.8, 0.9), 44], 0.8, 0.8); };
SH.L_station = (t, d, S) => { showSet('station'); const p = STA_P();
  if (t < S.lines[1].s - 0.2) { showSet('forest'); const k = Math.min(1, t / 5); [[JAMES, -0.4], [SARAH, 0.6], [DANIEL, 1.4]].forEach(([P_, x], i) => pose(P_, {t: t * 1.1 + i * 0.3, x, z: lerp(-12, -18, k) + i * 0.6, ry: Math.PI, walk: k < 1 ? 1 : 0}));
    if (t > 4.5) { showSet('station'); for (const q in p) pose(p[q].P, {t, x: p[q].x, z: p[q].z, ry: p[q].ry}); camMove(P(-4.4, 3.0, 3.6), P(-3.0, 2.9, 3.7), P(1, 1.2, -3), P(0.4, 1.2, -3), ease((t - 4.5) / 5), 50); }
    else camMove(P(0.5, 1.7, -6), P(0.5, 1.8, -9), P(0, 2, -20), P(0, 2, -22), ease(t / 4.5), 46); return; }
  for (const q in p) actor(p[q], t, S, {worry: q === 's' ? 0.8 : 0.4});
  if (t < S.lines[3].s - 0.2) camMove(P(-0.9, 2.5, 0.4), P(-0.8, 2.5, 0.2), P(0.2, 2.1, -2.2), P(0.2, 2.1, -2.2), ease((t - S.lines[1].s) / 4), 40);
  else if (inL(S, t, 3)) { closeOn(p.d, t, -0.7, 3.8, 40); const f = S.lines[3].s; ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => fileDoc(tt - f, f + 1.2); }
  else closeOn(p.m, t, 1.2, 3.8, 40); };
SH.L_knocks = (t, d, S) => { const l2 = S.lines[2];
  if (t < l2.s - 0.2) { showSet('station'); const p = STA_P(); for (const q in p) actor(p[q], t, S, {worry: 0.7}); camMove(P(2.8, 3.0, 3.0), P(2.4, 3.0, 2.6), P(0, 0.6, -0.4), P(0, 0.8, -0.4), ease(t / l2.s), 50); return; }
  showSet('basement'); const k = Math.min(1, (t - l2.s) / 5); pose(JAMES, {t: t * 1.1, x: -0.4, z: lerp(4.4, 0.8, k), ry: Math.PI, walk: k < 1 ? 1 : 0, armR: 0.8}); pose(DANIEL, {t: t * 1.1 + 0.4, x: 0.6, z: lerp(4.9, 1.4, k), ry: Math.PI, walk: k < 1 ? 1 : 0});
  if (t < l2.s + 5.5) camMove(P(2.4, 1.2, 0.8), P(2.2, 1.4, 1.2), P(0, 1.8, 4), P(0, 1.8, 1.2), ease((t - l2.s) / 5.5), 46);
  else camMove(P(0.3, 1.75, -0.2), P(0.2, 1.75, -1.6), P(0, 1.6, -4.9), P(0, 1.45, -4.9), ease((t - l2.s - 5.5) / 4), 40); };
SH.L_monitor = (t, d, S) => { const l3 = S.lines[3];
  if (t < S.lines[2].s - 0.2) { showSet('station'); const p = STA_P(); for (const q in p) if (q !== 'd' && q !== 'j') actor(p[q], t, S); pose(MICHAEL, {t, x: -2.5, z: -0.5, ry: face(-2.5, -0.5, 4.6, 3.6), blinks: [], vis: t > S.lines[1].s});
    camMove(P(4.6, 2.9, 3.6), P(4.6, 2.9, 3.6), P(1, 1.2, -1.6), P(-2.3, 1.9, -0.4), ease(t / S.lines[1].e), 44); ACTIVE.post = (q) => cctvH('CAM 3 · LAB', q, '14', 6);
    LBL_(t, [[fr(S, 1, 0.1), 'A SIXTH MAN']]); return; }
  showSet('basement'); const j = {P: JAMES, x: -0.4, z: 0.9, ry: Math.PI * 0.85}, dn = {P: DANIEL, x: 0.7, z: 1.5, ry: t < S.lines[2].e ? 0 : face(0.7, 1.5, -0.4, 0.9)};
  actor(j, t, S, {worry: 1}); actor(dn, t, S, {worry: 1});
  if (t < l3.s - 0.2) camMove(P(0.7, 2.6, -0.2), P(0.7, 2.6, 0), P(0.7, 2.2, 3), P(0.7, 2.2, 3), 0, 40);
  else camMove(P(2.0, 2.3, 3.6), P(1.8, 2.3, 3.2), P(-0.2, 2.2, 1.0), P(-0.2, 2.2, 1.0), ease((t - l3.s) / 4), 40);
  LBL_(t, [[S.lines[2].s, 'NOBODY THERE'], [S.lines[4].s, 'MICHAEL']]); };
SH.L_emily = (t, d, S) => { const l2 = S.lines[2];
  if (t < S.lines[1].s - 0.2) { showSet('forest'); [[SARAH, 0.4, 4], [MARCUS, -0.6, 6], [DANIEL, 1.2, 8]].forEach(([P_, x, z], i) => pose(P_, {t: t * 1.1 + i, x, z: z - t * 0.6, ry: Math.PI + Math.sin(t + i) * 0.6, walk: 0.8, worry: 0.9})); camMove(P(-2, 3, -6), P(-2, 3, -4), P(0, 1.4, 4), P(0, 1.4, 4), ease(t / 5), 46); LBL_(t, [[0.4, 'EMILY: MISSING']]); return; }
  if (t < l2.s - 0.2) { showSet('forest'); pose(MARCUS, {t, x: 4.6, z: 3.6, ry: face(4.6, 3.6, 4.2, 2.6), hp: 0.6, armR: 0.9}); pose(DANIEL, {t, x: 3.6, z: 4.4, ry: face(3.6, 4.4, 4.2, 2.6), worry: 0.8}); camMove(P(7.0, 2.6, 1.0), P(6.6, 2.4, 1.4), P(4.4, 0.8, 3.6), P(4.4, 0.8, 3.6), ease((t - S.lines[1].s) / 3), 44); return; }
  if (t < S.lines[4].s - 0.2) { showSet('forest'); const k = Math.min(1, (t - l2.s) / 6); pose(EMILY, {t: t * 1.1, x: lerp(6.2, 7.6, k), z: lerp(4.5, 8.0, k), ry: t > S.lines[3].s ? Math.PI : face(6.2, 4.5, 7.6, 8.0), walk: k < 1 ? 0.8 : 0, worry: t > S.lines[3].s ? 1 : 0});
    const sh = Math.sin(t * 7) * 0.05; camMove(P(5.4 + sh, 1.6, 2.2), P(5.8, 1.55 + sh, 3.0), P(7.4, 1.2, 9), P(7.6, 1.4, 8.6), ease((t - l2.s) / 7), 50); ACTIVE.draw2d = (tt) => camFrame(tt, 'CAM_EMILY.MP4'); if (t > S.lines[3].e + 0.15) ACTIVE.filter = 'brightness(0)'; return; }
  showSet('forest'); const m = {P: MARCUS, x: 4.4, z: 3.8, ry: face(4.4, 3.8, 3.0, 5.6)}; actor(m, t, S, {worry: 1}); pose(JAMES, {t, x: 3.0, z: 5.6, ry: face(3.0, 5.6, 4.4, 3.8), worry: 1}); closeOn(m, t, 0.7, 3.8, 40); };
SH.L_confess = (t, d, S) => { showSet('station'); const p = STA_P(); const j = {P: JAMES, x: -0.6, z: 0.2, ry: face(-0.6, 0.2, 1.4, -0.4), sit: true, sitH: 0.5}, dn = {P: DANIEL, x: 1.4, z: -0.4, ry: face(1.4, -0.4, -0.6, 0.2)};
  actor(j, t, S, {worry: 1}); actor(dn, t, S, {worry: 0.8}); actor(p.s, t, S, {worry: 0.6}); actor(p.m, t, S, {worry: 0.7});
  conv3(S, t, d, j, dn, [P(3, 2.6, 3), P(3, 2.6, 3), P(0.4, 1.6, -0.2), P(0.4, 1.6, -0.2), 44], -0.7, 0.7);
  LBL_(t, [[fr(S, 0, 0.1), '20 YEARS AGO'], [fr(S, 1, 0.3), 'MICHAEL · "DROWNED"'], [fr(S, 1, 0.75), 'ERASED FROM EVERY RECORD']]); };
SH.L_michael = (t, d, S) => { showSet('station'); const p = STA_P(); const mi = {P: MICHAEL, x: -3.4, z: 2.8, ry: face(-3.4, 2.8, -0.6, 0.6)}, j = {P: JAMES, x: -0.6, z: 0.6, ry: face(-0.6, 0.6, -3.4, 2.8)}, s = {P: SARAH, x: 0.6, z: 1.4, ry: face(0.6, 1.4, -3.4, 2.8)};
  actor(mi, t, S); actor(j, t, S, {worry: 1}); actor(s, t, S, {worry: 0.7}); actor({P: DANIEL, x: 1.2, z: 0.0, ry: face(1.2, 0, -3.4, 2.8)}, t, S, {worry: 0.8}); actor({P: MARCUS, x: 0.4, z: -1.0, ry: face(0.4, -1, -3.4, 2.8)}, t, S, {worry: 0.8});
  if (t < S.lines[1].s - 0.2) camMove(P(2.4, 2.6, -2.2), P(1.6, 2.4, -1.6), P(-3.4, 1.6, 3.6), P(-3.4, 2.0, 2.8), ease(t / S.lines[1].s), 40);
  else if (inL(S, t, 3)) closeOn(s, t, 0.7, 3.8, 40); else conv3(S, t, d, mi, j, [P(2, 2.6, -2), P(2, 2.6, -2), P(-2, 1.6, 1.6), P(-2, 1.6, 1.6), 44], 0.7, -0.7); };
SH.L_truth = (t, d, S) => { showSet('station'); STA.hemi.color.set('#c8e0ff'); const mi = {P: MICHAEL, x: -2.0, z: 1.8, ry: face(-2.0, 1.8, 0.8, -0.4)}, dn = {P: DANIEL, x: 0.8, z: -0.4, ry: face(0.8, -0.4, -2.0, 1.8)};
  actor(mi, t, S); actor(dn, t, S, {worry: 0.8}); pose(JAMES, {t, x: -0.8, z: -1.2, ry: face(-0.8, -1.2, -2, 1.8), worry: 1}); pose(SARAH, {t, x: 1.8, z: 1.0, ry: face(1.8, 1.0, -2, 1.8), worry: 0.6});
  const f = fr(S, 0, 0.3); if (t > f && t < S.lines[1].e) { closeOn(mi, t, -0.7, 4.2, 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => panel2d(tt - f, 'PROJECT ECHO · 2006', ['ISOLATION', 'MEMORY LOSS', 'HALLUCINATIONS', 'SUBJECTS: 9'], [2, S.lines[1].s]); }
  else conv3(S, t, d, mi, dn, [P(3, 2.6, 3), P(3, 2.6, 3), P(-0.6, 1.6, 0.6), P(-0.6, 1.6, 0.6), 44], 0.7, -0.7); };
SH.L_hatch = (t, d, S) => { showSet('forest'); const e = {P: EMILY, x: 6.8, z: 8.2, ry: face(6.8, 8.2, 8, 9), sit: true, sitH: 0.05};
  actor(e, t, S, {worry: 1, armR: 0.9}); const k = Math.min(1, t / 4); [[JAMES, 7.4, 6.4], [DANIEL, 9.2, 7.0], [SARAH, 6.0, 6.2], [MARCUS, 10.2, 6.0]].forEach(([P_, x, z], i) => pose(P_, {t: t * 1.1 + i, x, z: lerp(z - 5, z, k), ry: face(x, z, 8, 9), walk: k < 1 ? 1 : 0, worry: 1}));
  if (t < S.lines[1].s - 0.2) camMove(P(4.6, 2.2, 3.6), P(5.2, 2.0, 4.6), P(7.4, 0.6, 8.6), P(7.2, 0.8, 8.4), ease(t / 6), 44);
  else if (inL(S, t, 1)) closeOn(e, t, 0.6, 3.4, 40);
  else camMove(P(8.0, 1.0, 7.2), P(8.0, 0.7, 7.9), P(8, 0.2, 9), P(8, 0.2, 9), ease((t - S.lines[2].s) / 9), 40);
  LBL_(t, [[S.lines[2].s, 'JAMES\'S OWN VOICE'], [S.lines[4].s, 'DANIEL\'S OWN VOICE']]); };
SH.L_child = (t, d, S) => { showSet('forest'); const mi = {P: MICHAEL, x: 5.6, z: 6.0, ry: face(5.6, 6.0, 8.6, 6.6)}, dn = {P: DANIEL, x: 8.6, z: 6.6, ry: face(8.6, 6.6, 5.6, 6.0)}, j = {P: JAMES, x: 10.0, z: 4.6, ry: face(10, 4.6, 8.6, 6.6)};
  actor(mi, t, S); actor(dn, t, S, {worry: 1}); actor(j, t, S, {worry: 1});
  if (inL(S, t, 3)) { const f = S.lines[3].s; closeOn(dn, t, 0.7, 4.0, 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { photo2d(tt - f, dd, S, null, () => { oldPhoto(true); o.strokeStyle = '#ff3a50'; o.lineWidth = 7; o.beginPath(); o.arc(-40, 90, 70, 0, 7); o.stroke(); }, ''); big('THE BOY WAS DANIEL'); }; }
  else if (t > S.lines[4].s - 0.2) conv3(S, t, d, dn, j, [P(9, 2.6, 1), P(9, 2.6, 1), P(9.3, 1.8, 5.6), P(9.3, 1.8, 5.6), 44], -0.7, 0.7);
  else conv3(S, t, d, mi, dn, [P(7, 2.6, 1.6), P(7, 2.6, 1.6), P(7, 1.8, 6.3), P(7, 1.8, 6.3), 44], 0.7, -0.7);
  LBL_(t, [[fr(S, 2, 0.3), 'HIS FATHER WAS A RESEARCHER']]); };
SH.L_alarm = (t, d, S) => { if (t < 3.5) { showSet('station'); STA.alarm.intensity = Math.sin(t * 10) > 0 ? 60 : 4; STA.hemi.color.set('#ff8080'); const k = t / 3.5;
    [[DANIEL, 0.8], [SARAH, 0.0], [MARCUS, 1.6], [EMILY, -0.8], [JAMES, -1.6]].forEach(([P_, x], i) => pose(P_, {t: t * 1.6 + i, x: x - 2 * k, z: lerp(-1, 3, k), ry: face(0, 0, -3.6, 4), walk: 1, worry: 1})); camMove(P(3, 2.6, 3), P(2.6, 2.6, 3.4), P(-2, 1.4, 0), P(-3.6, 1.4, 3.6), ease(k), 48); ACTIVE.filter = 'contrast(1.1)'; return; }
  showSet('forest'); [[DANIEL, 0.4], [SARAH, -0.6], [MARCUS, 1.2], [EMILY, -1.4], [JAMES, 0.0]].forEach(([P_, x], i) => pose(P_, {t: t * 1.6 + i, x, z: -6 + (t - 3.5) * 2.6 + i * 0.8, ry: 0, walk: 1, worry: 1}));
  camMove(P(0.6, 1.4, 12), P(0.6, 1.3, 14), P(0, 1.4, 0), P(0, 1.4, 4), ease((t - 3.5) / 5.5), 44); };
SH.L_doubles = (t, d, S) => { showSet('beach'); beachMood('storm'); BG_OVR = BG_SKY; BCH.prints.visible = false; const gone = t > fr(S, 3, 0.25); if (!gone) doublesOnBoat(t);
  pose(DANIEL, {t, x: 0.4, z: -6.8, ry: Math.PI, worry: 1}); pose(SARAH, {t, x: -1.0, z: -6.4, ry: Math.PI, worry: 1}); pose(MARCUS, {t, x: 1.6, z: -6.2, ry: Math.PI, worry: 1}); pose(EMILY, {t, x: -2.0, z: -5.8, ry: Math.PI, worry: 1}); if (!gone) pose(JAMES, {t, x: 2.6, z: -6.6, ry: Math.PI, worry: 1});
  const mi = {P: MICHAEL, x: -3.0, z: 9.6, ry: Math.PI}; if (t > S.lines[4].s - 2) actor(mi, t, S);
  if (t < S.lines[1].s) camMove(P(-4, 1.4, -3), P(-3.6, 1.6, -4), P(-2, 2, -20), P(-3, 2, -19), ease(t / 6), 34);
  else if (t < S.lines[3].s) camMove(P(4.0, 3.2, -6.0), P(3.8, 3.2, -6.4), P(-3, 2.2, -19), P(-2.8, 2.4, -19.6), ease((t - S.lines[1].s) / 8), 16);
  else if (t < S.lines[4].s - 0.2) { camMove(P(-5, 2.0, -1), P(-4.4, 1.8, -2), P(0.4, 1.2, -7), P(1.6, 1.2, -7), ease((t - S.lines[3].s) / 6), 44); if (t < S.lines[3].s + 0.8) ACTIVE.filter = 'brightness(2.6)'; }
  else closeOn(mi, t, 0.5, 4.2, 40);
  LBL_(t, [[fr(S, 1, 0.5), 'FIVE PEOPLE. EXACTLY LIKE US.'], [S.lines[2].s, '"DON\'T COME BACK!"'], [fr(S, 3, 0.8), 'JAMES: GONE']]); };
SH.L_rescue = (t, d, S) => { if (t < S.lines[1].s - 0.2) { seaScene(t, {island: false, raft: true}); const r = SEA.raft.position.y;
    [[DANIEL, 0.4, 0.3], [SARAH, -0.4, 0.4], [MARCUS, 0.3, -0.5], [EMILY, -0.4, -0.4]].forEach(([P_, x, z], i) => pose(P_, {t, x, y: r + 0.2, z, ry: i * 1.6, sit: true, sitH: 0.05, worry: 0.6}));
    camMove(P(-10, 3, 10), P(-6, 2.4, 6), P(0, 0.5, 0), P(-20, 6, -40), ease(t / S.lines[1].s), 44); LBL_(t, [[2, '3 DAYS LATER'], [fr(S, 0, 0.6), '4 SURVIVORS']]); return; }
  showSet('office'); const iv = {P: INVEST, x: 0, z: -1.6, ry: 0, sit: true, sitH: 0.55}, dn = {P: DANIEL, x: 0, z: 0.5, ry: Math.PI, sit: true, sitH: 0.55};
  actor(iv, t, S); actor(dn, t, S, {worry: 0.8}); closeOn(iv, t, 1.3, 4.2, 40); LBL_(t, [[S.lines[1].s, 'NO ISLAND AT THOSE COORDINATES'], [S.lines[2].s, 'JAMES MILLER: NEVER EXISTED']]); };
function newPhoto() { o.fillStyle = '#f3dca0'; o.fillRect(-330, -370, 660, 580); o.fillStyle = '#8fd3ff'; o.fillRect(-330, -370, 660, 260); o.fillStyle = '#2fa84f'; o.fillRect(-330, -150, 660, 70);
  [['#e8742c', '#4a2e1c'], ['#1f3a5f', '#9a9a9a'], ['#2f8fe0', '#8a3a1c'], ['#d63a3a', '#141010'], ['#f28ab0', '#f0cf6a']].forEach(([b, h], i) => figure2d(-250 + i * 125, 20, 0.82, b, h, '#efc49c', i >= 2 && i !== 3));
  o.save(); o.globalAlpha = 0.65; figure2d(230, -130, 0.45, '#cdb98a', '#3a2a1c', '#efc49c'); o.restore(); }
SH.L_photo = (t, d, S) => { showSet('office'); const iv = {P: INVEST, x: 0, z: -1.6, ry: 0, sit: true, sitH: 0.55}, dn = {P: DANIEL, x: 0, z: 0.5, ry: Math.PI, sit: true, sitH: 0.55};
  actor(iv, t, S); actor(dn, t, S, {worry: 1}); closeOn(dn, t, -1.3, 4.2, 40);
  const f = 0.6, z = S.lines[2].s; ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { photo2d(tt - f, dd, S, null, () => { newPhoto(); if (tt > z + 2) { o.strokeStyle = '#ff3a50'; o.lineWidth = 7; o.beginPath(); o.arc(230, -130, 80, 0, 7); o.stroke(); } }, ''); big(tt > z + 2 ? 'MY FATHER' : tt > S.lines[1].s ? 'TAKEN 3 DAYS AGO' : 'NOT THE SAME PHOTO'); }; };
function boyPhoto() { o.fillStyle = '#9fd0c8'; o.fillRect(-330, -370, 660, 580); o.fillStyle = '#8fd3ff'; o.fillRect(-330, -370, 660, 200); o.fillStyle = '#c4c8cc'; o.fillRect(-300, -260, 600, 300);
  figure2d(-60, 0, 1.1, '#cdb98a', '#3a2a1c', '#efc49c'); figure2d(110, 90, 0.6, '#e8742c', '#4a2e1c', '#efc49c'); o.fillStyle = 'rgba(150,100,40,0.25)'; o.fillRect(-330, -370, 660, 580); }
SH.L_box = (t, d, S) => { showSet('apt'); const dn = {P: DANIEL, x: -2.4, z: 2.4, ry: face(-2.4, 2.4, -2.8, 1.6), hp: 0.5}; pose(DANIEL, {t, x: dn.x, z: dn.z, ry: dn.ry, hp: 0.5, armR: 0.9, worry: 0.6});
  camMove(P(0.4, 2.2, 0.4), P(-0.6, 2.0, 0.2), P(-2.8, 0.4, 1.6), P(-2.8, 0.4, 1.6), ease(t / 5), 42);
  const f = fr(S, 0, 0.3); if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - f, dd, S, S.lines[1].s - f, boyPhoto, 'When you remember|the island, it will|remember you.'); } };
SH.L_call = (t, d, S) => { showSet('apt'); const dn = {P: DANIEL, x: 0, z: 1.6, ry: Math.PI, sit: true, sitH: 0.5}; actor(dn, t, S, {phoneR: t > S.lines[1].s - 0.5, worry: 1});
  if (t < S.lines[1].s - 0.3) { camMove(P(-2.6, 2.4, -1.6), P(-2.0, 2.2, -1.0), P(0, 1.2, 1.4), P(0, 1.6, 1.6), ease(t / 4), 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phone2d(tt - 0.4, 'UNKNOWN', '2:17 AM', true); }
  else closeOn(dn, t, t > S.lines[4].s ? 0.6 : -0.6, 3.8, 40); LBL_(t, [[S.lines[1].s, 'JAMES'], [S.lines[3].s, 'STILL ON THE ISLAND'], [fr(S, 5, 0.6), '20 YEARS AGO']]); };
SH.L_window = (t, d, S) => { showSet('apt'); pose(DANIEL, {t, x: 0.2, z: -2.4, ry: Math.PI, worry: 1}); pose(MICHAEL, {t, x: 1.2, z: -10.5, ry: 0, armR: 1, smile: t > 3, blinks: []});
  if (t < S.lines[1].s) camMove(P(1.4, 2.0, 2.2), P(0.9, 1.9, 0.6), P(1.0, 1.4, -10), P(1.1, 1.6, -10.5), ease(t / S.lines[1].s), 40);
  else if (t < S.lines[2].s) camMove(P(0.6, 1.8, -3.0), P(0.8, 1.8, -4.2), P(1.2, 2.2, -10.5), P(1.2, 2.3, -10.5), ease((t - S.lines[1].s) / 4), 16);
  else { seaScene(t); SEA.boat.visible = false; camMove(P(-30, 5, 30), P(-50, 9, 50), P(10, 10, -120), P(10, 14, -120), ease((t - S.lines[2].s) / 6), 32); } };
