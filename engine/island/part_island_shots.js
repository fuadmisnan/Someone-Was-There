
// ================= island helpers =================
function RESET() { BG_OVR = null; BG_SKY = '#8fd3ff'; beachMood('day'); forestNight(false); STA.alarm.intensity = 0; STA.hemi.color.set('#f0fff8'); BCH.boat2.visible = false; BCH.prints.visible = true; FOR.six.visible = false; }
function lab(txt) { o.save(); o.font = `800 ${LAND ? 52 : 58}px Montserrat, Poppins`; o.textAlign = 'center'; o.fillStyle = '#ffd23f'; o.lineWidth = 10; o.strokeStyle = '#0b0910'; o.lineJoin = 'round';
  const y = LAND ? H * 0.15 : 300; o.strokeText(txt, W / 2, y); o.fillText(txt, W / 2, y); o.restore(); }
function labT(t, spec) { let cur = null; for (const [t0, l] of spec) if (t >= t0) cur = l; if (cur) lab(cur); }
const fr = (S, i, f) => { const l = S.lines[i]; return l ? l.s + (l.e - l.s) * f : 999; };
const inL = (S, t, i) => { const l = S.lines[i]; return l && t > l.s - 0.2 && t < l.e + 0.3; };
const big = (txt, y = 430, col = '#ffd23f') => { o.save(); o.fillStyle = col; o.font = '800 58px Montserrat, Poppins'; o.textAlign = 'center'; o.lineWidth = 10; o.strokeStyle = '#0b0910'; o.lineJoin = 'round'; o.strokeText(txt, OW / 2, y); o.fillText(txt, OW / 2, y); o.restore(); };
function navMap(t) { dim(0.5); const k = ease(t / 0.5); o.save(); o.translate(OW / 2, 900 + (1 - k) * 120); o.globalAlpha = k;
  o.fillStyle = '#10161f'; rr(-420, -360, 840, 720, 30); o.fill(); o.fillStyle = '#0e5a8a'; rr(-390, -300, 780, 560, 16); o.fill();
  o.strokeStyle = 'rgba(160,220,255,0.25)'; o.lineWidth = 2; for (let i = -390; i < 390; i += 65) { o.beginPath(); o.moveTo(i, -300); o.lineTo(i, 260); o.stroke(); } for (let j = -300; j < 260; j += 65) { o.beginPath(); o.moveTo(-390, j); o.lineTo(390, j); o.stroke(); }
  o.fillStyle = '#ffd23f'; o.beginPath(); o.moveTo(0, 20); o.lineTo(-20, 60); o.lineTo(20, 60); o.fill(); if (Math.floor(t * 2) % 2) { o.strokeStyle = '#ffd23f'; o.beginPath(); o.arc(0, 40, 50, 0, 7); o.stroke(); }
  o.fillStyle = '#7fd8ff'; o.font = 'bold 36px "DejaVu Sans Mono"'; o.textAlign = 'center'; o.fillText('GPS · 17°42\'S 154°08\'W', 0, -320); o.fillStyle = '#ff5f78'; o.font = '800 46px Montserrat, Poppins'; o.fillText('NO LAND DETECTED', 0, 320); o.restore(); }
function oldPhoto(boy, sepia = true) { o.fillStyle = '#f3dca0'; o.fillRect(-330, -370, 660, 580); o.fillStyle = '#8fd3ff'; o.fillRect(-330, -370, 660, 260); o.fillStyle = '#2fa84f'; o.fillRect(-330, -150, 660, 50);
  const ppl = [['#cdb98a', '#3a2a1c'], ['#1f3a5f', '#4a3a2a'], ['#d8d0c0', '#6a4a2a'], ['#8a7a5e', '#3a3028'], ['#f4f4f4', '#2a1e18']];
  ppl.forEach(([b, h], i) => figure2d(-250 + i * 125, 0, 0.82, b, h, '#efc49c', i === 2));
  if (boy) figure2d(-40, 90, 0.48, '#e8742c', '#4a2e1c', '#efc49c');
  if (sepia) { o.fillStyle = 'rgba(150,100,40,0.28)'; o.fillRect(-330, -370, 660, 580); } }
function fileDoc(t, hiAt) { dim(0.55); const k = ease(t / 0.5); o.save(); o.translate(OW / 2, 900 + (1 - k) * 120); o.globalAlpha = k; o.rotate(-0.03);
  o.fillStyle = '#f6efdc'; o.fillRect(-380, -430, 760, 860); o.fillStyle = '#c0392b'; o.font = '800 40px Montserrat, Poppins'; o.textAlign = 'center'; o.fillText('PROJECT ECHO · CLASSIFIED', 0, -360);
  o.fillStyle = '#2a2a35'; o.font = 'bold 30px "DejaVu Sans Mono"'; o.fillText('SUBJECT FILE  ·  14.10.2006', 0, -310);
  o.fillStyle = '#cfd6de'; o.fillRect(-330, -260, 230, 290); figure2d(-215, -30, 0.95, '#e8742c', '#4a2e1c', '#efc49c');
  o.textAlign = 'left'; o.fillStyle = '#2a2a35'; o.font = 'bold 36px "DejaVu Sans Mono"'; ['NAME:', '', 'STATUS:', 'ACTIVE', 'ISLAND:', 'SITE 4'].forEach((r, i) => o.fillText(r, -70, -220 + i * 48));
  if (t > hiAt) { o.fillStyle = 'rgba(255,60,80,0.25)'; o.fillRect(-80, -200, 420, 56); } o.fillStyle = '#c0392b'; o.font = '800 40px "DejaVu Sans Mono"'; o.fillText('DANIEL CARTER', -70, -160);
  o.fillStyle = '#5a5f6a'; o.font = 'bold 28px "DejaVu Sans Mono"'; for (let i = 0; i < 5; i++) o.fillRect(-330, 90 + i * 52, 560 - (i % 3) * 90, 16); o.restore(); }
function camFrame(tt, label) { o.save(); o.strokeStyle = 'rgba(255,255,255,0.85)'; o.lineWidth = 6; const m = LAND ? 60 : 50; o.strokeRect(m, m * 3, W - 2 * m, H - m * 6);
  o.fillStyle = '#ff3a3a'; o.beginPath(); o.arc(m + 40, m * 3 + 50, 14, 0, 7); if (Math.floor(tt * 2) % 2 === 0) o.fill(); o.fillStyle = '#ffffff'; o.font = '700 40px "DejaVu Sans Mono"'; o.textAlign = 'left'; o.fillText('REC  ' + label, m + 70, m * 3 + 64); o.restore(); }
function onDeck(P, x, z, ry, extra = {}) { const y = SEA.boat.position.y + DECK.y; return {P, x, y, z, ry, ...extra}; }
const CREW = () => ({d: onDeck(DANIEL, -0.8, -2.2, Math.PI + 0.25), j: onDeck(JAMES, 0.2, -3.6, Math.PI), s: onDeck(SARAH, 0.9, -2.0, Math.PI - 0.25), m: onDeck(MARCUS, 0.2, -0.3, Math.PI / 2), e: onDeck(EMILY, -0.3, -1.1, Math.PI * 0.8)});
const ROW = () => [onDeck(DANIEL, 0.6, -3.8, Math.PI / 2), onDeck(JAMES, 0.6, -2.9, Math.PI / 2), onDeck(SARAH, 0.6, -2.0, Math.PI / 2), onDeck(MARCUS, 0.6, -1.1, Math.PI / 2), onDeck(EMILY, 0.6, -0.2, Math.PI / 2)];
function crewPose(t, S, C, ex = {}) { for (const k in C) actor(C[k], t, S, ex[k] || {}); }

// ================= EP1 =================
SH.sea_dead = (t, d, S) => { seaScene(t); const C = CREW(); crewPose(t, S, C, {j: {worry: t > 6 ? 0.7 : 0}, m: {worry: t > 6 ? 0.6 : 0}});
  camMove(P(16, 9, 14), P(7, 3.6, 7), P(0, 1, -10), P(0, 2, -2), ease(t / d), LAND ? 46 : 56); };
SH.crew = (t, d, S) => { seaScene(t); const C = CREW(); if (t > S.lines[0].e + 0.2) crewPose(t, S, C, {m: {worry: 0.8, armR: 0.8}, j: {worry: 0.6}});
  const l0 = S.lines[0]; if (t < l0.e + 0.2) { const R_ = ROW(); R_.forEach(p => actor(p, t, S, {smile: true})); const k = Math.min(1, t / l0.e), i = Math.min(4, Math.floor(k * 5)), zz = lerp(-3.8, -0.2, ease(k * 1.08 - 0.04)), y0 = R_[0].y;
    const names = ['DANIEL CARTER · FILMMAKER', 'CAPT. JAMES MILLER', 'DR. SARAH COLLINS · BIOLOGIST', 'MARCUS REED · PHOTOGRAPHER', 'EMILY BROOKS · MED STUDENT'];
    camMove(P(5.2, y0 + 2.4, zz), P(5.2, y0 + 2.4, zz), P(0.6, y0 + 2.0, zz), P(0.6, y0 + 2.0, zz), 0, LAND ? 36 : 40); ACTIVE.draw2d = () => lab(names[i]); }
  else if (inL(S, t, 1)) { closeOn(C.m, t, 0, 4.0, 40); const f = S.lines[1].s + 0.6; ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => navMap(tt - f); }
  else closeOn(C.j, t, 0.4, 4.4, 40); };
SH.island_view = (t, d, S) => { seaScene(t); const C = CREW(); crewPose(t, S, C, {j: {worry: 0.8}});
  if (t < S.lines[1].s - 0.2) camMove(P(1.5, 3.2, 3.0), P(0.8, 3.0, 2.2), P(6, 8, -120), P(10, 14, -120), ease(t / 5), LAND ? 40 : 46); else closeOn(C.j, t, 0.4, 4.2, 40);
  ACTIVE.draw2d = () => labT(t, [[1.5, 'NOT ON ANY MAP']]); };
SH.beach_prints = (t, d, S) => { showSet('beach'); BG_OVR = BG_SKY;
  const e = {P: EMILY, x: -0.6, z: -4.6, ry: Math.PI * 0.85}; actor(e, t, S, {hp: 0.5, sit: false, worry: 0.4});
  pose(DANIEL, {t, x: 0.8, z: -3.6, ry: Math.PI + 0.3, worry: 0.3}); pose(MARCUS, {t, x: -2.0, z: -2.6, ry: Math.PI - 0.4}); pose(JAMES, {t, x: 1.4, z: -1.6, ry: Math.PI}); pose(SARAH, {t, x: -0.4, z: -1.4, ry: Math.PI});
  camMove(P(-2.2, 1.6, -9.0), P(-1.6, 1.8, -8.0), P(-1.0, 0.2, -4.0), P(-0.6, 1.4, -4.2), ease(t / d), LAND ? 44 : 52); };
SH.cabin_int = (t, d, S) => { showSet('cabin');
  const s = {P: SARAH, x: 0.0, z: -0.5, ry: 0}, j = {P: JAMES, x: 1.6, z: 1.8, ry: face(1.6, 1.8, 0.0, -0.5)};
  pose(DANIEL, {t, x: 2.6, z: 1.4, ry: -Math.PI * 0.7, worry: 0.3}); pose(MARCUS, {t, x: -2.8, z: -1.6, ry: Math.PI / 2}); pose(EMILY, {t, x: -1.6, z: -2.2, ry: 0.4});
  if (t < S.lines[1].s - 0.2) { actor(s, t, S, {hp: 0.5}); actor(j, t, S); camMove(P(-3.0, 2.7, 2.6), P(-1.0, 2.7, 2.7), P(1.6, 1.0, -2.4), P(-0.2, 0.1, 0.4), ease(t / S.lines[1].s), 46);
    ACTIVE.draw2d = () => labT(t, [[fr(S, 0, 0.45), 'AN OLD RADIO'], [fr(S, 0, 0.75), 'PHOTOGRAPHS']]); }
  else { s.ry = face(0.0, -0.5, 1.6, 1.8); actor(s, t, S, {armR: 0.9, worry: 0.6}); actor(j, t, S, {worry: 0.4}); closeOn(s, t, 1, 4.2, 40);
    const f = S.lines[1].s + 0.3; ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { photo2d(tt - f, dd, S, null, () => { oldPhoto(true); o.strokeStyle = '#ff3a50'; o.lineWidth = 7; o.beginPath(); o.arc(-125, -20, 95, 0, 7); o.stroke(); }, ''); big('HIS JACKET'); }; } };
SH.james_photo = (t, d, S) => { showSet('cabin');
  const s = {P: SARAH, x: -1.6, z: 0.2, ry: face(-1.6, 0.2, 1.2, -0.4)}, j = {P: JAMES, x: 1.2, z: -0.4, ry: face(1.2, -0.4, -1.6, 0.2)};
  actor(s, t, S, {worry: 0.5}); actor(j, t, S, {worry: 1, armR: t < 3 ? 0.8 : 0}); pose(DANIEL, {t, x: 0, z: 2.2, ry: Math.PI, worry: 0.5});
  conv3(S, t, d, j, s, [P(0, 2.4, 3), P(0, 2.4, 3), P(0.4, 1.8, 0.8), P(0.4, 1.8, 0.8), 46], 1, -1); };
SH.boat_gone = (t, d, S) => { showSet('beach'); beachMood('sunset'); BG_OVR = BG_SKY; BCH.prints.visible = false;
  pose(JAMES, {t, x: 1.6, z: -6.4, ry: Math.PI, worry: 1}); pose(DANIEL, {t, x: 3.0, z: -5.8, ry: Math.PI + 0.3, worry: 0.8}); pose(SARAH, {t, x: -0.8, z: -5.0, ry: Math.PI - 0.2, worry: 0.8});
  camMove(P(4.2, 1.6, -12.5), P(3.6, 1.5, -11.6), P(1.8, 1.0, -6.4), P(2.0, 0.8, -7.4), ease(t / d), 44); ACTIVE.draw2d = () => labT(t, [[1.6, 'ROPE: CUT']]); };
SH.prints_six = (t, d, S) => { showSet('forest'); forestNight(true); BG_OVR = BG_SKY; FOR.six.visible = t > S.lines[1].s - 0.3;
  const k = Math.min(1, t / 3);
  pose(DANIEL, {t, x: -8.4, z: lerp(-10.2, -9.4, k), ry: 0, worry: 0.9, armR: 0.9});
  if (t < S.lines[1].s - 0.3) camMove(P(-4.0, 1.6, -3.0), P(-5.4, 1.7, -4.4), P(-8, 1.4, -10), P(-8, 1.4, -10), ease(t / 6), 46);
  else camMove(P(-8.4, 3.4, -6.2), P(-8.4, 3.6, -6.6), P(-8, 0, -8.8), P(-8, 0, -8.4), ease((t - S.lines[1].s) / 4), LAND ? 50 : 58);
  ACTIVE.draw2d = () => labT(t, [[fr(S, 1, 0.45), '6 SETS OF FOOTPRINTS'], [fr(S, 1, 0.85), 'ONLY 5 OF US']]); };
SH.endcard = (t, d, S) => { showSet('beach'); beachMood('storm'); BG_OVR = '#1a2440'; pose(FIGURE, {t, x: 0, z: 9, ry: Math.PI});
  camMove(P(0, 1.8, -8), P(0, 1.8, -6), P(0, 2.4, 12), P(0, 2.0, 9), ease(t / d), 44); ACTIVE.draw2d = (tt, dd, SS) => cardDraw(tt, SS); };

// ================= EP2 =================
SH.tree_carve = (t, d, S) => { showSet('forest');
  const m = {P: MARCUS, x: 2.2, z: 0.4, ry: face(2.2, 0.4, 3.4, -1.4)}, s = {P: SARAH, x: 0.4, z: 0.6, ry: face(0.4, 0.6, -0.6, 2.4)}, j = {P: JAMES, x: -0.6, z: 2.4, ry: face(-0.6, 2.4, 0.4, 0.6)};
  actor(m, t, S, {armR: t < 4 ? 0.9 : 0, worry: 0.5}); pose(DANIEL, {t, x: 1.6, z: 2.4, ry: face(1.6, 2.4, 3.4, -1.4), worry: 0.6});
  if (t < S.lines[2].s - 0.2) { actor(s, t, S, {worry: 0.4}); actor(j, t, S, {worry: 0.6}); if (t < S.lines[1].s) closeOn(m, t, 1, 4.2, 40);
    else camMove(P(3.0, 1.9, 2.2), P(3.3, 1.8, 1.4), P(3.4, 1.7, -1.4), P(3.4, 1.7, -1.4), ease((t - S.lines[1].s) / 4), LAND ? 34 : 44); }
  else { actor(s, t, S, {worry: 0.6}); actor(j, t, S, {worry: 0.8}); conv3(S, t, d, s, j, [P(3, 2.4, 4), P(3, 2.4, 4), P(0, 1.8, 1.4), P(0, 1.8, 1.4), 44], 1, 1.6); } };
const STA_P = () => ({s: {P: SARAH, x: 0.2, z: -2.2, ry: face(0.2, -2.2, 0.8, 0.8)}, m: {P: MARCUS, x: 1.8, z: -0.9, ry: face(1.8, -0.9, 0.2, -2.2)}, e: {P: EMILY, x: -1.8, z: 0.6, ry: face(-1.8, 0.6, -2.6, 3)}, d: {P: DANIEL, x: 0.8, z: 0.8, ry: face(0.8, 0.8, 0.2, -2.2)}, j: {P: JAMES, x: -0.6, z: 1.8, ry: face(-0.6, 1.8, 0.2, -2.2)}});
SH.station = (t, d, S) => { showSet('station'); const p = STA_P(); for (const k in p) actor(p[k], t, S, {worry: k === 's' && t > S.lines[1].s ? 0.9 : 0.3});
  if (t < S.lines[1].s - 0.2) { camMove(P(4.4, 3.0, 3.6), P(3.0, 2.9, 3.7), P(-1, 1.2, -3), P(-0.4, 1.2, -3), ease(t / S.lines[1].s), 50); ACTIVE.draw2d = () => labT(t, [[1.5, 'ABANDONED RESEARCH STATION']]); }
  else { closeOn(p.s, t, -1, 4.2, 40); const f = fr(S, 1, 0.25); if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => fileDoc(tt - f, f + 1.0); } } };
SH.basement = (t, d, S) => { showSet('basement'); const k = Math.min(1, t / 4);
  pose(JAMES, {t: t * 1.1, x: -0.4, z: lerp(4.2, 0.6, k), ry: Math.PI, walk: k < 1 ? 1 : 0, armR: 0.8}); pose(DANIEL, {t: t * 1.1 + 0.4, x: 0.6, z: lerp(4.8, 1.2, k), ry: Math.PI, walk: k < 1 ? 1 : 0});
  if (t < 4.5) camMove(P(-2.2, 2.4, 4.6), P(-2.0, 2.3, 3.6), P(0, 1.6, -0.5), P(0, 1.7, -0.5), ease(t / 4.5), 46);
  else camMove(P(0, 1.75, -0.3), P(0, 1.75, -1.4), P(0, 1.6, -4.9), P(0, 1.45, -4.9), ease((t - 4.5) / (d - 4.5)), 40); };
SH.monitor = (t, d, S) => { const j = S.lines[1];
  if (t < j.s - 0.2) { showSet('station'); const p = STA_P(); for (const k in p) if (k !== 'd' && k !== 'j') actor(p[k], t, S);
    pose(MICHAEL, {t, x: -2.5, z: -0.5, ry: face(-2.5, -0.5, 4.6, 3.6), worry: 0.2, blinks: []});
    camMove(P(4.6, 2.9, 3.6), P(4.6, 2.9, 3.6), P(-0.2, 1.2, -1.0), P(-2.0, 1.6, -0.2), ease(t / (j.s)), LAND ? 52 : 62);
    ACTIVE.post = (q) => cctvH('CAM 3 · LAB', q, '14', 6); ACTIVE.draw2d = () => labT(t, [[fr(S, 0, 0.62), '6 PEOPLE ON CAMERA']]); }
  else { showSet('basement'); const jj = {P: JAMES, x: -0.4, z: 0.6, ry: Math.PI * 0.85}; actor(jj, t, S, {worry: 1}); pose(DANIEL, {t, x: 0.6, z: 1.2, ry: Math.PI, worry: 0.9}); camMove(P(1.4, 2.3, 3.2), P(1.2, 2.3, 2.8), P(-0.4, 2.2, 0.6), P(-0.4, 2.2, 0.6), ease(t / d), 40); ACTIVE.draw2d = () => lab('MICHAEL?'); } };
SH.emily_cam = (t, d, S) => { const l1 = S.lines[1], f = fr(S, 0, 0.55);
  if (t < f) { showSet('station'); const p = STA_P(); actor(p.s, t, S, {worry: 1}); actor(p.m, t, S, {worry: 0.8}); actor(p.d, t, S, {worry: 0.8}); actor(p.j, t, S, {worry: 0.8});
    camMove(P(-3.6, 2.5, 3.2), P(-3.0, 2.4, 2.8), P(-1.8, 1.2, 0.6), P(-1.8, 1.2, 0.6), ease(t / f), 44); ACTIVE.draw2d = () => labT(t, [[0.8, 'EMILY: MISSING']]); }
  else { showSet('forest'); const k = Math.min(1, (t - f) / (l1.s - f)); pose(EMILY, {t: t * 1.1, x: lerp(6.2, 7.6, k), z: lerp(4.5, 8.0, k), ry: t > l1.s ? Math.PI : face(6.2, 4.5, 7.6, 8.0), walk: k < 1 ? 0.8 : 0, worry: t > l1.s ? 1 : 0});
    const sh = Math.sin(t * 7) * 0.05; camMove(P(5.4 + sh, 1.6, 2.2), P(5.8, 1.55 + sh, 3.0), P(7.4, 1.2, 9), P(7.6, 1.4, 8.6), ease((t - f) / (d - f)), 50);
    ACTIVE.draw2d = (tt) => camFrame(tt, 'CAM_EMILY.MP4'); if (t > l1.e + 0.15) ACTIVE.filter = 'brightness(0)'; } };
SH.michael_door = (t, d, S) => { showSet('station'); const p = STA_P(); const l1 = S.lines[1];
  const j = {P: JAMES, x: -0.6, z: 0.2, ry: face(-0.6, 0.2, 1.4, -0.4), sit: true, sitH: 0.5}; actor(j, t, S, {worry: 1}); actor(p.s, t, S, {worry: 0.6}); actor(p.m, t, S, {worry: 0.7}); actor(p.d, t, S, {worry: 0.7});
  const mi = {P: MICHAEL, x: -3.6, z: 3.3, ry: face(-3.6, 3.3, -0.6, 0.2)}; const mVis = t > fr(S, 1, 0.3);
  if (mVis) actor(mi, t, S, {worry: 0.1});
  if (t < l1.s - 0.2) { closeOn(j, t, 1, 4.2, 40); ACTIVE.draw2d = () => labT(t, [[fr(S, 0, 0.1), '20 YEARS AGO'], [fr(S, 0, 0.62), 'MICHAEL · "DROWNED"']]); }
  else if (t < S.lines[2].s - 0.2) camMove(P(-0.6, 2.4, -2.9), P(-1.2, 2.3, -2.2), P(-3.6, 1.6, 3.6), P(-3.6, 1.9, 3.4), ease((t - l1.s) / (l1.e - l1.s)), LAND ? 42 : 46);
  else { closeOn(mi, t, 1, 4.0, 40); ACTIVE.draw2d = () => lab('MICHAEL'); } };

// ================= EP3 =================
SH.experiment = (t, d, S) => { showSet('station'); const p = STA_P();
  const mi = {P: MICHAEL, x: -2.2, z: 2.2, ry: face(-2.2, 2.2, 0.8, -0.2)}; actor(mi, t, S); actor(p.s, t, S, {worry: 0.6}); actor(p.m, t, S, {worry: 0.6}); actor({P: DANIEL, x: 0.8, z: -0.2, ry: face(0.8, -0.2, -2.2, 2.2)}, t, S, {worry: 0.7}); actor({P: JAMES, x: -0.2, z: -1.0, ry: face(-0.2, -1.0, -2.2, 2.2)}, t, S, {worry: 1});
  closeOn(mi, t, t < 8 ? 1 : -1, 4.2, 40); const f = fr(S, 0, 0.3); if (t > f && t < S.lines[0].e) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => panel2d(tt - f, 'PROJECT ECHO · 2006', ['ISOLATION', 'MEMORY LOSS', 'HALLUCINATIONS', 'SUBJECTS: 9'], [2, fr(S, 0, 0.55)]); } };
SH.hatch = (t, d, S) => { showSet('forest');
  const e = {P: EMILY, x: 6.8, z: 8.2, ry: face(6.8, 8.2, 8, 9), sit: true, sitH: 0.05}; actor(e, t, S, {worry: 1, armR: 0.9});
  pose(JAMES, {t, x: 7.4, z: 7.0, ry: face(7.4, 7.0, 8, 9), worry: 1}); pose(DANIEL, {t, x: 8.9, z: 7.4, ry: face(8.9, 7.4, 8, 9), worry: 0.9}); pose(SARAH, {t, x: 6.2, z: 6.6, ry: face(6.2, 6.6, 8, 9), worry: 0.7});
  if (t < S.lines[1].s) closeOn(e, t, 1, 3.6, 40); else camMove(P(8.0, 1.2, 6.6), P(8.0, 0.9, 7.6), P(8, 0.2, 9), P(8, 0.2, 9), ease((t - S.lines[1].s) / 5), 44);
  ACTIVE.draw2d = () => labT(t, [[S.lines[1].s, 'JAMES\'S VOICE'], [S.lines[2].s, 'DANIEL\'S VOICE']]); };
SH.child_reveal = (t, d, S) => { showSet('forest');
  const mi = {P: MICHAEL, x: 6.2, z: 5.0, ry: face(6.2, 5.0, 8.4, 6.8)}, dn = {P: DANIEL, x: 8.4, z: 6.8, ry: face(8.4, 6.8, 6.2, 5.0)};
  actor(mi, t, S); actor(dn, t, S, {worry: 0.9}); pose(JAMES, {t, x: 10.0, z: 5.2, ry: face(10.0, 5.2, 8.4, 6.8), worry: 1});
  const f = fr(S, 2, 0.45); if (t > f) { closeOn(dn, t, 1, 4.2, 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { photo2d(tt - f, dd, S, null, () => { oldPhoto(true); o.strokeStyle = '#ff3a50'; o.lineWidth = 7; o.beginPath(); o.arc(-40, 90, 70, 0, 7); o.stroke(); }, ''); big('THE BOY WAS DANIEL'); }; }
  else conv3(S, t, d, dn, mi, [P(9, 2.4, 2), P(9, 2.4, 2), P(7.2, 1.8, 6), P(7.2, 1.8, 6), 44], 1, -1); };
function doublesOnBoat(t) { BCH.boat2.visible = true; BCH.boat2.position.set(-3, Math.sin(t) * 0.05, -19); BCH.boat2.updateMatrixWorld(true);
  [[0.9, -2.2], [0.3, -0.6], [-0.9, -2.4], [-0.7, -0.2], [0.1, -3.4]].forEach(([x, z], i) => { const v = BCH.boat2.localToWorld(V(x, 1.16, z)); pose(D2[i], {t, x: v.x, y: v.y, z: v.z, ry: 0.5, armR: i === 0 && t > 6 ? 1 : 0}); }); }
SH.beach_doubles = (t, d, S) => { showSet('beach'); beachMood('storm'); BG_OVR = BG_SKY; BCH.prints.visible = false;
  const l2 = S.lines[2]; const gone = t > fr(S, 2, 0.3); if (!gone) doublesOnBoat(t);
  pose(DANIEL, {t, x: 0.4, z: -6.8, ry: Math.PI, worry: 1}); pose(SARAH, {t, x: -1.0, z: -6.4, ry: Math.PI, worry: 1}); pose(MARCUS, {t, x: 1.6, z: -6.2, ry: Math.PI, worry: 1}); pose(EMILY, {t, x: -2.0, z: -5.8, ry: Math.PI, worry: 1}); if (!gone) pose(JAMES, {t, x: 2.6, z: -6.6, ry: Math.PI, worry: 1});
  if (t < fr(S, 0, 0.4)) camMove(P(4, 2.2, 1), P(3, 2.0, -1), P(0, 1, -10), P(-2, 1.6, -18), ease(t / 3.5), 46);
  else if (t < l2.s) camMove(P(4.0, 3.2, -6.0), P(3.6, 3.2, -6.6), P(-3, 2.2, -19), P(-2.8, 2.4, -19.6), ease((t - 3.5) / 6), LAND ? 18 : 22);
  else camMove(P(6, 2.0, -2), P(5.2, 1.8, -3), P(0.4, 1.2, -7), P(1.6, 1.2, -7), ease((t - l2.s) / (l2.e - l2.s)), 46);
  if (t > l2.s && t < l2.s + 0.6) { ACTIVE.filter = 'brightness(3)'; }
  ACTIVE.draw2d = () => labT(t, [[fr(S, 0, 0.62), 'FIVE OF US. ON THE BOAT.'], [S.lines[1].s, '"DON\'T COME BACK!"'], [l2.s + 1, 'JAMES: GONE']]); };
SH.rescue = (t, d, S) => { seaScene(t, {island: false, raft: true});
  const r = SEA.raft.position.y; [[DANIEL, 0.4, 0.3], [SARAH, -0.4, 0.4], [MARCUS, 0.3, -0.5], [EMILY, -0.4, -0.4]].forEach(([P_, x, z], i) => pose(P_, {t, x, y: r + 0.2, z, ry: i * 1.6, sit: true, sitH: 0.05, worry: 0.6}));
  camMove(P(6, 6, 8), P(4, 3.4, 6), P(0, 0, 0), P(-8, 3, -20), ease(t / d), LAND ? 46 : 56); ACTIVE.draw2d = () => labT(t, [[fr(S, 0, 0.3), '4 SURVIVORS'], [fr(S, 0, 0.75), 'JAMES MILLER: NO RECORD']]); };
SH.call = (t, d, S) => { showSet('apt'); APT.ph.scr && APT.ph.scr.material.color.set(t < S.lines[1].s && Math.floor(t * 3) % 2 ? '#7fd0ff' : '#1a2a4a');
  const dn = {P: DANIEL, x: 0, z: 1.6, ry: Math.PI, sit: true, sitH: 0.5}; actor(dn, t, S, {phoneR: t > S.lines[1].s - 0.5, worry: 1});
  closeOn(dn, t, t > 7 ? -1 : 1, 3.8, 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => { if (tt < S.lines[1].s - 0.3) phone2d(tt, 'UNKNOWN', '2:17 AM', true); else if (tt > S.lines[1].s) labT(tt, [[S.lines[1].s, 'JAMES?'], [S.lines[3].s + 2.4, '20 YEARS AGO']]); }; };
SH.window_michael = (t, d, S) => { showSet('apt'); pose(DANIEL, {t, x: 0.2, z: -2.4, ry: Math.PI, worry: 1}); pose(MICHAEL, {t, x: 1.2, z: -10.5, ry: 0, armR: 1, smile: t > 3, blinks: []});
  if (t < 4) camMove(P(0.9, 2.0, 1.8), P(0.7, 1.9, 0.6), P(1.0, 1.4, -10), P(1.1, 1.6, -10.5), ease(t / 4), 40); else camMove(P(0.7, 1.8, -3.0), P(0.8, 1.8, -4.0), P(1.2, 2.2, -10.5), P(1.2, 2.3, -10.5), ease((t - 4) / 4), LAND ? 22 : 26);
  ACTIVE.draw2d = () => labT(t, [[1.2, 'MICHAEL'], [fr(S, 0, 0.55), 'WE NEVER LEFT']]); };
