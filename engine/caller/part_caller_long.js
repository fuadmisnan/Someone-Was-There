
let BG_OVR = null;

// ================= LONG VIDEO shots (16:9, new angles) =================
function cardText(S, t, kind) {
  ACTIVE.draw2d = (tt, dd, SS) => { const a = Math.min(1, ease(tt / 0.5), (dd - tt) / 0.4); if (a <= 0) return;
    dim(0.5 * a); const p = SS.card.split('|'); const u = LAND ? 1 : 0.8, cy = LAND ? H * 0.44 : 860;
    o.save(); o.globalAlpha = a; o.textAlign = 'center';
    if (kind === 'chap') { o.font = `700 ${46 * u}px Poppins`; o.fillStyle = '#ff8aa0'; o.fillText(p[0], W / 2, cy - 70 * u); o.fillRect(W / 2 - 90 * u, cy - 40 * u, 180 * u, 5 * u);
      o.font = `800 ${104 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(255,80,110,0.7)'; o.shadowBlur = 40; o.fillText(p[1], W / 2, cy + 70 * u); }
    else { o.font = `600 ${44 * u}px Poppins`; o.fillStyle = 'rgba(255,235,240,0.9)'; o.fillText('SOMEONE WAS THERE  PRESENTS', W / 2, cy - 150 * u);
      o.font = `800 ${120 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(255,60,90,0.8)'; o.shadowBlur = 50; o.fillText(p[0], W / 2, cy); o.fillStyle = '#ffd23f'; o.fillText(p[1], W / 2, cy + 135 * u); }
    o.restore(); }; }
const CHAPV = {
  house: () => { showSet('house'); return [P(5, 3, 4), P(4.4, 2.9, 3.4), P(-0.8, 1.2, -2.6), P(-0.8, 1.2, -2.6)]; },
  apt: () => { showSet('aptx'); return [P(8, 2.6, 8), P(6, 2.8, 6), P(0, 3, -11), P(0, 3.4, -11)]; },
  station: () => { showSet('station'); return [P(6.6, 3.0, 5.0), P(5.8, 2.9, 4.4), P(-2.6, 1.6, -4), P(-2.6, 1.6, -4)]; },
  storage: () => { showSet('storage'); return [P(4.4, 2.8, 6.4), P(3.8, 2.7, 5.6), P(0, 1.2, -4), P(0, 1.2, -4)]; },
  restaurant: () => { showSet('restaurant'); return [P(-4.6, 2.8, 4.0), P(-4.0, 2.7, 3.6), P(0, 1, 0), P(0, 1, 0)]; },
  prison: () => { showSet('prison'); return [P(0.6, 2.2, 6), P(0.4, 2.2, 4.4), P(0, 2.2, -6), P(0, 2.2, -6)]; },
};
for (const k in CHAPV) SH['Lchap_' + k] = (t, d, S) => { const [a, b, c, e] = CHAPV[k](); camMove(a, b, c, e, ease(t / d), 46); cardText(S, t, 'chap'); };
SH.Ltitle = (t, d, S) => { showSet('house'); houseLights(0.4); ring(HOUSE.phone, t); camMove(P(5.4, 1.6, 4.4), P(4.6, 1.4, 3.4), P(3.4, 1.0, 1.6), P(3.4, 1.0, 1.6), ease(t / d), 40); cardText(S, t, 'title'); };
SH.L_cold = (t, d, S) => { showSet('prison'); PRS.pic.visible = false; ring(STN.phone, t);
  pose(CARTER_P, {t, x: -1.6, z: -1.5, ry: -Math.PI / 2, worry: 0.7, hp: 0.2});
  camMove(P(1.6, 2.6, 3.4), P(1.0, 2.4, 2.0), P(-1.8, 1.9, -1.5), P(-2.2, 1.8, -1.5), ease(t / d), 42); };
// 1
SH.L_house1 = (t, d, S) => { showSet('house');
  const dv = {P: DAVID, x: -0.8, z: -2.9, ry: 0.1, sit: true, sitH: 0.55}, c = {P: CARTER, x: -2.4, z: -0.6, ry: face(-2.4, -0.6, -0.8, -2.9)};
  const arrive = S.lines[1] ? Math.min(1, t / S.lines[1].s) : 1;
  actor(dv, t, S, {worry: 1}); pose(CARTER, {t: t * 1.1, x: lerp(-4.2, -2.4, arrive), z: lerp(3.4, -0.6, arrive), ry: c.ry, walk: arrive < 1 ? 1 : 0, talk: talk(S, t, 'C'), worry: 0.2, bob: true});
  pose(ANNA, {t, x: 3.4, z: -3.6, ry: face(3.4, -3.6, -0.8, -2.9), worry: 0.3, bob: true, blinks: [2, 6]});
  if (t < (S.lines[2] ? S.lines[2].s - 0.3 : d)) camMove(P(4.6, 2.6, 3.6), P(4.0, 2.5, 3.0), P(-0.8, 1.4, -2.6), P(1.6, 1.6, -3.2), ease(t / (S.lines[2] ? S.lines[2].s : d)), 50);
  else conv2(S, t, d, c, dv, [P(4, 2.6, 3), P(3.6, 2.5, 2.6), P(-0.8, 1.6, -2.4), P(-0.8, 1.6, -2.4), 46]); };
SH.L_house2 = (t, d, S) => { showSet('house');
  const dv = {P: DAVID, x: -0.8, z: -2.9, ry: 0.1, sit: true, sitH: 0.55}, c = {P: CARTER, x: -2.4, z: -0.6, ry: face(-2.4, -0.6, -0.8, -2.9)}, an = {P: ANNA, x: 3.4, z: -3.6, ry: face(3.4, -3.6, -2.4, -0.6)};
  const toAnna = S.lines[4] && t > S.lines[4].s - 0.4; if (toAnna) c.ry = face(-2.4, -0.6, 3.4, -3.6);
  actor(dv, t, S, {worry: 0.9}); actor(c, t, S, {worry: 0.2}); actor(an, t, S, {worry: 0.3});
  if (toAnna) conv2(S, t, d, c, an, [P(0, 2.6, 2), P(0.2, 2.5, 1.6), P(3, 1.8, -3), P(3, 1.8, -3), 44]);
  else conv2(S, t, d, c, dv, [P(4, 2.6, 3), P(3.6, 2.5, 2.6), P(-0.8, 1.6, -2.4), P(-0.8, 1.6, -2.4), 46]); };
SH.L_calllog = (t, d, S) => { showSet('house'); const ph = APT.phone;
  pose(DAVID, {t, x: -0.8, z: -2.9, ry: 0.1, sit: true, sitH: 0.55, armR: 1.2, hp: 0.4, worry: 0.9}); pose(CARTER, {t, x: 0.2, z: -1.8, ry: face(0.2, -1.8, -0.8, -2.9), hp: 0.4});
  camMove(P(-2.6, 2.3, -0.8), P(-2.3, 2.2, -1.2), P(-0.7, 1.6, -2.4), P(-0.7, 1.6, -2.4), ease(t / d), 42);
  const l0 = S.lines[0]; if (l0 && t < l0.e + 0.4) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phone2d(tt, 'RECENTS', 'SUNDAY', false, 'PRIVATE NUMBER|8:47 PM|Incoming · 0:41'); } };
SH.L_night = (t, d, S) => { showSet('aptx'); BG_OVR = '#141838'; policeLights(t);
  camMove(P(6, 1.6, 6), P(4.6, 2.0, 4.6), P(-3.5, 1.4, -2.6), P(0, 3.2, -11), ease(t / d), 46);
  const l0 = S.lines[0]; ACTIVE.post = (tt) => { if (l0 && tt < l0.e) clock2d(tt, 11 * 60 + 28, 11 * 60 + 31, l0.e); }; };
// 2
SH.L_carter_call = (t, d, S) => { showSet('station'); STN.mob.scr.material.color.set('#7fd0ff');
  const c = {P: CARTER, x: -3.0, z: -0.6, ry: 0}; const up = S.lines[2] && t > S.lines[2].s - 0.3;
  pose(CARTER, {t, x: -3.0, z: -0.6, ry: 0, phoneR: t > 2.2, sit: !up, sitH: 0.55, worry: talk(S, t, 'K') ? 0.8 : 0.4, talk: talk(S, t, 'C'), bob: true});
  if (t < 2.2) camMove(P(-4.4, 1.7, 1.4), P(-4.0, 1.6, 1.2), P(-3.5, 1.1, 0.2), P(-3.5, 1.1, 0.2), ease(t / 2.2), 40);
  else { cam.position.set(-5.6, 2.5, 1.6); cam.lookAt(-3.0, up ? 2.15 : 1.85, -0.6); cam.fov = 40; cam.updateProjectionMatrix(); }
  if (t > 1.0 && t < 3.0) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phone2d(tt - 1.0, 'UNKNOWN|NUMBER', 'WED · 07:15', true); } };
SH.L_emily_call = (t, d, S) => { showSet('station'); pose(CARTER, {t: t * 1.2, x: lerp(-3.0, 1.6, Math.min(1, t / 3)), z: lerp(-0.6, 2.0, Math.min(1, t / 3)), ry: face(-3.0, -0.6, 1.6, 2.0), walk: t < 3 ? 1 : 0, phoneR: true, talk: talk(S, t, 'C'), worry: 0.7});
  camMove(P(3.6, 2.4, 4.2), P(3.4, 2.4, 4.4), P(-2, 1.9, 0), P(1.4, 1.9, 2), ease(t / d), 46); };
SH.L_apt_ext = (t, d, S) => { showSet('aptx'); policeLights(t);
  const w = Math.min(1, t / (d * 0.9)); pose(CARTER, {t: t * 1.1, x: lerp(-1.2, 0.4, w), z: lerp(2.0, -6.8, w), ry: Math.PI, walk: w < 1 ? 1 : 0}); pose(EMILY, {t: t * 1.1, x: lerp(0.4, 1.4, w), z: lerp(2.6, -6.4, w), ry: Math.PI, walk: w < 1 ? 1 : 0});
  camMove(P(5, 1.8, 6), P(4, 2.2, 3), P(0, 2, -2), P(0.5, 2.6, -8), ease(t / d), 48); };
SH.L_apt_body = (t, d, S) => { showSet('apt');
  pose(PETER, {t, x: -0.6, z: -0.4, ry: Math.PI / 2 + 0.4, lying: true, floorLie: true, closed: true});
  pose(CARTER, {t, x: 0.8, z: 1.6, ry: face(0.8, 1.6, -0.6, -0.4), worry: 0.6, hp: 0.4}); pose(EMILY, {t, x: -1.6, z: 2.2, ry: face(-1.6, 2.2, -0.6, -0.4), worry: 0.7, hp: 0.3});
  const l1 = S.lines[1]; if (l1 && t > l1.s - 0.2) camMove(P(-3.0, 1.0, -2.6), P(-2.8, 1.2, -2.4), P(-0.6, 0.4, -0.4), P(-0.5, 1.4, 4.38), ease((t - l1.s) / 3), 46);
  else camMove(P(-0.5, 2.4, 4.0), P(-0.5, 2.3, 3.6), P(-0.5, 1.4, 4.38), P(-0.6, 0.5, -0.4), ease(t / (l1 ? l1.s : d)), 50); };
SH.L_apt_phone = (t, d, S) => { showSet('apt'); APT.phone.scr.material.color.set('#7fd0ff');
  pose(PETER, {t, x: -0.6, z: -0.4, ry: Math.PI / 2 + 0.4, lying: true, floorLie: true, closed: true});
  const e = {P: EMILY, x: 0.6, z: -0.2, ry: face(0.6, -0.2, 1.8, -1.7)}, c = {P: CARTER, x: 2.8, z: -0.2, ry: face(2.8, -0.2, 1.8, -1.7)};
  actor(e, t, S, {worry: 0.8}); actor(c, t, S, {worry: 0.7, hp: 0.3});
  const l1 = S.lines[1], l2 = S.lines[2];
  if (l1 && t > l1.s - 0.2 && t < l1.e + 0.3) { cam.position.set(2.6, 2.6, -2.8); cam.lookAt(0.6, 2.05, -0.2); cam.fov = 40; cam.updateProjectionMatrix(); }
  else if (l2 && t > l2.s - 0.2) closeOn(c, t, -1, 3.4, 40);
  else camMove(P(1.6, 1.8, 0.2), P(1.7, 1.6, -0.4), P(1.8, 1.0, -1.7), P(1.8, 1.0, -1.7), ease(t / d), 34);
  if (!l1 || t < l1.s - 0.2) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phone2d(tt, 'PRIVATE · 07:14', 'NEW MESSAGE', false, 'You arrived|exactly when|I expected.'); } };
// 3
SH.L_board = (t, d, S) => { showSet('station'); pose(CARTER, {t, x: -1.4, z: -4.4, ry: Math.PI + 0.5, armR: t > 1.5 ? 1.3 : 0, worry: 0.5}); pose(EMILY, {t, x: -3.8, z: -3.8, ry: Math.PI - 0.4, worry: 0.4});
  camMove(P(-2.6, 1.6, -1.6), P(-2.6, 1.8, -2.0), P(-2.6, 2.0, -5.9), P(-2.6, 2.2, -5.9), ease(t / d), 50); };
SH.L_house3 = (t, d, S) => { showSet('house'); houseLights(0.8);
  const dv = {P: DAVID, x: 3.4, z: -3.0, ry: face(3.4, -3.0, 1.2, -0.6)}, c = {P: CARTER, x: 1.2, z: -0.6, ry: face(1.2, -0.6, 3.4, -3.0)};
  actor(dv, t, S, {worry: 0.8}); actor(c, t, S, {worry: 0.4, armR: S.lines[1] && t > S.lines[1].s && t < S.lines[1].e + 0.6 ? 1.2 : 0});
  conv2(S, t, d, c, dv, [P(-1.6, 2.6, 2.6), P(-1.2, 2.5, 2.2), P(2.2, 1.8, -1.8), P(2.2, 1.8, -1.8), 46]);
  const l1 = S.lines[1]; if (l1 && t > l1.s - 0.2 && t < l1.e + 1.2) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - l1.s + 0.2, dd, S, null, () => figure2d(0, -30, 1.4, '#4a4a5a', '#1a1414', '#d9a57f'), ''); } };
// 4
SH.L_reeves = (t, d, S) => { showSet('storage'); pose(CARTER, {t, x: 0.4, z: 3.4, ry: Math.PI - 0.2, hp: 0.45, armR: 1.0, worry: 0.6});
  camMove(P(-2.4, 2.6, 4.2), P(-2.0, 2.4, 3.8), P(-0.3, 1.1, 2.3), P(-0.3, 1.1, 2.3), ease(t / d), 42);
  const l2 = S.lines[2]; if (l2 && t > l2.s - 0.4) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => note2d(tt - (l2.s - 0.4), 'The caller|always knows|who dies next.'); } };
SH.L_photo_cap = (t, d, S) => { showSet('storage'); pose(EMILY, {t, x: -1.2, z: 3.0, ry: face(-1.2, 3.0, 0.4, 3.4), armR: 1.2, talk: talk(S, t, 'E'), worry: 0.4}); pose(CARTER, {t, x: 0.4, z: 3.4, ry: face(0.4, 3.4, -1.2, 3.0), worry: 0.6});
  camMove(P(-0.4, 2.5, 6.2), P(-0.4, 2.4, 5.6), P(-0.4, 1.9, 3.2), P(-0.4, 1.9, 3.2), ease(t / d), 44);
  const l1 = S.lines[1]; if (l1 && t > l1.s + 0.6) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - l1.s - 0.6, dd, S, null, () => { o.fillStyle = '#c0394b'; o.fillRect(-330, -370, 660, 200); o.fillStyle = '#ffd38a'; o.fillRect(-300, -340, 600, 40); figure2d(-110, -20, 1.0, '#556b2f', '#4a3020', '#e8c09a'); figure2d(120, -30, 1.05, '#1f3a6a', '#cfcfcf', '#f0c9a8'); }, ''); } };
// 5
SH.L_captain2 = (t, d, S) => { showSet('captain');
  const ms = {P: SULLIVAN, x: 0.2, z: -2.7, ry: 0, sit: true, sitH: 0.55}, c = {P: CARTER, x: -1.2, z: 0.6, ry: face(-1.2, 0.6, 0.2, -2.7)};
  const stand = S.lines[3] && t > S.lines[3].s - 0.6; if (stand) { ms.sit = false; ms.x = 2.2; ms.z = -3.0; ms.ry = S.lines[5] && t > S.lines[5].s - 0.4 ? face(2.2, -3.0, -1.2, 0.6) : -0.2 + Math.PI; }
  actor(ms, t, S, {worry: 0.4}); actor(c, t, S, {worry: 0.3});
  const turned = !stand || ms.ry !== -0.2 + Math.PI;
  if (stand && !turned) { cam.position.set(0.4, 2.5, -1.2); cam.lookAt(2.2, 2.2, -3.6); cam.fov = 40; cam.updateProjectionMatrix(); }
  else conv2(S, t, d, c, ms, [P(2.6, 2.6, 2.6), P(2.2, 2.5, 2.2), P(0.2, 1.6, -1.6), P(0.2, 1.6, -1.6), 44]); };
// 6
SH.L_own_voice = (t, d, S) => { showSet('station'); stnLights(0.35); const l1 = S.lines[1]; const ringing = !l1 || t < l1.s - 0.4;
  STN.mob.scr.material.color.set(Math.floor(t * 3) % 2 ? '#7fd0ff' : '#2a4a8a'); if (ringing) ring(STN.mob, t);
  pose(CARTER, {t, x: -3.0, z: -0.9, ry: 0, sit: true, sitH: 0.55, phoneR: !ringing, worry: ringing ? 0.4 : 1, talk: talk(S, t, 'C')});
  if (ringing) camMove(P(-6.0, 2.6, 2.6), P(-5.4, 2.4, 2.0), P(-3.0, 1.6, -0.6), P(-3.0, 1.6, -0.6), ease(t / (l1 ? l1.s : d)), 44);
  else { cam.position.set(-1.0, 2.4, 1.4); cam.lookAt(-3.0, 1.95, -0.9); cam.fov = 38; cam.updateProjectionMatrix(); }
  if (l1 && t > l1.s - 1.2 && t < l1.s + 1.4) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phone2d(tt - (l1.s - 1.2), 'JAMES CARTER|(YOU)', 'INCOMING · 23:02', true); } };
SH.L_drawer = (t, d, S) => { showSet('station'); stnLights(0.45); STN.cd.drawer.position.z = 0.45; const l1 = S.lines[1];
  pose(CARTER, {t, x: -2.3, z: -0.9, ry: 0.2, armR: l1 && t > l1.s ? 0 : 1.1, phoneR: l1 && t > l1.s, hp: 0.5, worry: 0.9});
  if (l1 && t > l1.s - 0.2) closeOn({P: CARTER, x: -2.3, z: -0.9, ry: 0.2}, t, 1, 3.4, 40);
  else { camMove(P(-0.6, 2.0, 1.4), P(-1.0, 1.9, 1.0), P(-2.0, 0.4, 0.4), P(-2.0, 0.5, 0.4), ease(t / d), 42);
    if (t > 0.6) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - 0.6, dd, S, (l1 ? l1.s : dd) - 0.6 - 2.4, () => { o.fillStyle = '#e8d8c0'; o.fillRect(-260, -200, 520, 300); o.fillStyle = '#c0394b'; o.beginPath(); o.moveTo(-280, -200); o.lineTo(0, -340); o.lineTo(280, -200); o.fill(); figure2d(0, -40, 1.0, '#2fb3c0', '#7a4a2a', '#f3d3b8', true); }, '11:30 PM.|Don\'t be late.'); } } };
SH.L_emily_rep = (t, d, S) => { showSet('station'); stnLights(0.5);
  const e = {P: EMILY, x: -0.6, z: 1.8, ry: face(-0.6, 1.8, -2.3, -0.9)}, c = {P: CARTER, x: -2.3, z: -0.9, ry: face(-2.3, -0.9, -0.6, 1.8)};
  actor(e, t, S, {worry: 0.7, armR: 0.9}); actor(c, t, S, {worry: 1});
  conv2(S, t, d, c, e, [P(1.6, 2.6, -2.6), P(1.2, 2.5, -2.2), P(-1.4, 1.8, 0.4), P(-1.4, 1.8, 0.4), 44]);
  const l2 = S.lines[2]; if (l2 && t > l2.s - 0.2) { const k = ease((t - l2.s) / 2.5); cam.position.set(-2.3 + Math.sin(c.ry) * lerp(3.4, 2.2, k), 2.45, -0.9 + Math.cos(c.ry) * lerp(3.4, 2.2, k)); cam.lookAt(-2.3, 2.15, -0.9); cam.fov = 40; cam.updateProjectionMatrix(); } };
// 7
SH.L_cctv2 = (t, d, S) => { const l1 = S.lines[1];
  if (!l1 || t < l1.s - 0.3) { showSet('station'); pose(EMILY, {t, x: 1.4, z: 2.4, ry: face(1.4, 2.4, 0, 3.6), talk: talk(S, t, 'E'), armR: 0.9, worry: 0.6}); pose(CARTER, {t, x: 0, z: 3.6, ry: face(0, 3.6, 1.4, 2.4), worry: 1});
    cam.position.set(-0.6, 2.5, 0.2); cam.lookAt(1.4, 2.1, 2.4); cam.fov = 40; cam.updateProjectionMatrix(); return; }
  showSet('restaurant'); const tt = t - l1.s; const k = Math.min(1, tt / 3);
  pose(CLAIRE, {t, x: lerp(-4.6, -0.9, Math.min(1, tt / 2.4)), z: 1.5, ry: tt < 2.4 ? Math.PI / 2 : Math.PI / 2, walk: tt < 2.4 ? 1 : 0, sit: tt >= 2.4, sitH: 0.55});
  const dvIn = Math.min(1, Math.max(0, (tt - 3) / 2)); pose(DAVID, {t: t * 1.1, x: lerp(4.6, 0.9, dvIn), z: 1.5, ry: -Math.PI / 2, walk: dvIn > 0 && dvIn < 1 ? 1 : 0, sit: dvIn >= 1, sitH: 0.55, armR: tt > 6.5 ? 1.2 : 0, vis: dvIn > 0});
  RST.env.visible = tt > 6.5; camMove(P(-4.6, 3.2, 4.6), P(-4.6, 3.2, 4.6), P(0, 0.8, 1.2), P(0, 0.8, 1.2), 0, 56);
  ACTIVE.post = (q) => cctvFilter('CAM 03 · ROSA\'S DINER · 22:15', q, 0); };
SH.L_david_phone2 = (t, d, S) => { showSet('house'); houseLights(0.35); const l1 = S.lines[1]; const ans = l1 && t > l1.s - 0.6; if (!ans) ring(HOUSE.phone, t);
  const w = Math.min(1, t / 3); pose(CARTER, {t: t * 1.1, x: ans ? 2.8 : lerp(-2, 2.0, w), z: ans ? 1.4 : lerp(4.2, 2.4, w), ry: ans ? face(2.8, 1.4, 3.4, 1.6) + 0.3 : face(-2, 4.2, 3.4, 1.6), walk: !ans && w < 1 ? 1 : 0, phoneR: ans, worry: 0.9, talk: talk(S, t, 'C'), bob: true});
  if (!ans) camMove(P(-3.6, 2.4, -2.0), P(-3.2, 2.3, -1.6), P(1.0, 1.6, 2.6), P(3.4, 1.0, 1.6), ease(t / (l1 ? l1.s : d)), 48);
  else { cam.position.set(5.6, 2.6, 1.0); cam.lookAt(2.8, 1.95, 1.4); cam.fov = 40; cam.updateProjectionMatrix(); } };
// 8
SH.L_empty_desk = (t, d, S) => { showSet('station'); STN.ed.scr.material.color.set('#0a0c12');
  pose(CARTER, {t: t * 1.1, x: lerp(3.6, 1.4, Math.min(1, t / 3)), z: lerp(3.4, 1.4, Math.min(1, t / 3)), ry: face(3.6, 3.4, 0.2, 0), walk: t < 3 ? 1 : 0, worry: 0.7});
  camMove(P(-2.4, 3.0, -3.4), P(-2.0, 2.9, -3.0), P(0.8, 1.6, 0.8), P(0.8, 1.6, 0.8), ease(t / d), 52); };
SH.L_reception2 = (t, d, S) => { showSet('station');
  const r = {P: RECEPT, x: 5.6, z: 4.9, ry: Math.PI}, c = {P: CARTER, x: 4.8, z: 2.4, ry: face(4.8, 2.4, 5.6, 4.9)};
  actor(r, t, S, {worry: 0.4}); actor(c, t, S, {worry: 0.8});
  conv2(S, t, d, c, r, [P(2.4, 2.6, 1.0), P(2.6, 2.5, 1.4), P(5.2, 1.9, 3.8), P(5.2, 1.9, 3.8), 44]);
  const l3 = S.lines[3]; if (l3 && t > l3.s + 0.6) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - l3.s - 0.6, dd, S, null, () => figure2d(0, -30, 1.4, '#2f6fb0', '#2a1a14', '#f0cfae', true), ''); } };
SH.L_login = (t, d, S) => { showSet('station'); stnLights(0.4); STN.cd.scr.material.color.set('#9fe0ff');
  pose(CARTER, {t, x: -3.3, z: -0.9, ry: 0, sit: true, sitH: 0.55, worry: 0.9, hp: 0.15});
  camMove(P(-3.0, 1.9, -1.3), P(-3.1, 1.85, -1.1), P(-3.3, 1.45, -0.32), P(-3.3, 1.45, -0.32), ease(t / d), 40); ACTIVE.filter = 'saturate(1.1)';
  const l1 = S.lines[1]; if (l1 && t > l1.s) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - l1.s, dd, S, null, () => { figure2d(-110, -20, 1.0, '#556b2f', '#4a3020', '#e8c09a'); figure2d(120, -20, 1.0, '#2f6fb0', '#2a1a14', '#f0cfae', true); }, ''); }
  else ACTIVE.post = () => { o.save(); o.fillStyle = 'rgba(10,16,30,0.82)'; rr(W * 0.25, H * 0.3, W * 0.5, H * 0.4, 20); o.fill(); o.fillStyle = '#7fd8ff'; o.font = '700 44px "DejaVu Sans Mono"'; o.textAlign = 'left';
    ['CASE #4471 · MILLER, D.', 'CREATED BY: J.CARTER', 'LOGIN: jcarter@pd', 'STAFF: E. ROSS — NOT FOUND'].forEach((l, i) => { o.fillStyle = i === 3 ? '#ff6a7a' : '#7fd8ff'; o.fillText(l, W * 0.28, H * 0.38 + i * 70); }); o.restore(); }; };
// 9
SH.L_storage2 = (t, d, S) => { showSet('storage'); STO.led.material.color.set(Math.floor(t * 2) % 2 ? '#ff2a2a' : '#5a1010');
  const l0 = S.lines[0]; const w = l0 ? Math.min(1, t / (l0.e)) : 1;
  pose(CARTER, {t: t * 1.1, x: lerp(0, 0.5, w), z: lerp(7.0, 3.5, w), ry: Math.PI, walk: w < 1 ? 1 : 0, hp: w >= 1 ? 0.5 : 0, worry: 0.8});
  if (w < 1) camMove(P(-1.6, 2.6, 0.4), P(-1.4, 2.5, 0.8), P(0, 1.9, 6), P(0.3, 1.6, 3.6), ease(w), 46);
  else { cam.position.set(-1.6, 2.0, 1.4); cam.lookAt(0.4, 1.7, 3.3); cam.fov = 40; cam.updateProjectionMatrix(); }
  if (S.lines[1] && t > S.lines[1].s - 0.6) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => rec2d(tt, 'M. REEVES · FILE 06', talk(SS, tt, 'MR')); } };
SH.L_remember = (t, d, S) => { const l1 = S.lines[1];
  if (!l1 || t < l1.s - 0.2) { showSet('storage'); pose(CARTER, {t, x: 0.5, z: 3.5, ry: Math.PI, hp: 0.6, worry: 1}); const k = ease(t / 2); camMove(P(0.5, 4.6, 5.2), P(0.5, 4.2, 4.8), P(0.5, 1, 3.0), P(0.5, 1, 3.0), k, 50); return; }
  showSet('station'); ACTIVE.filter = 'sepia(0.75) saturate(1.2)'; stnLights(0.6);
  pose(CARTER, {t, x: 5.4, z: 3.4, ry: face(5.4, 3.4, 6.8, 2.2), armR: 1.0, worry: 0.2}); pose(MICHAEL, {t, x: -4.2, z: -4.0, ry: face(-4.2, -4.0, 5.4, 3.4), worry: 0.6, hp: 0.1});
  camMove(P(3.0, 2.6, 6.0), P(3.2, 2.5, 5.6), P(5.4, 1.9, 3.4), P(-4.2, 2.0, -4.0), ease((t - l1.s) / (d - l1.s)), 44);
  ACTIVE.post = () => { o.save(); o.font = `700 ${LAND ? 40 : 46}px Poppins`; o.fillStyle = 'rgba(255,240,210,0.9)'; o.textAlign = 'left'; o.fillText('SIX YEARS AGO', 70, LAND ? 90 : 230); o.restore(); }; };
// 10
SH.L_rebecca2 = (t, d, S) => { showSet('storage');
  const e = {P: EMILY, x: 0, z: 6.4, ry: Math.PI}, c = {P: CARTER, x: 0.4, z: 3.4, ry: face(0.4, 3.4, 0, 6.4)};
  const step = S.lines[3] ? ease((t - S.lines[3].s) / 1.4) : 0; e.z = lerp(6.4, 4.8, step); e.ry = face(0, e.z, 0.4, 3.4); c.ry = face(0.4, 3.4, 0, e.z);
  actor(e, t, S, {worry: 0.1, armR: S.lines[5] && t > S.lines[5].s ? 1.2 : 0}); actor(c, t, S, {worry: 1});
  const l0 = S.lines[0]; if (l0 && t < l0.e + 0.3) { camMove(P(-0.6, 2.2, 1.4), P(-0.4, 2.2, 1.8), P(0.4, 2.0, 3.4), P(0, 2.0, 6.4), ease(t / (l0.e + 0.3)), 44); return; }
  conv2(S, t, d, c, e, [P(2.8, 2.6, 4.6), P(2.6, 2.5, 4.4), P(0.2, 1.9, 4.6), P(0.2, 1.9, 4.6), 46]); };
SH.L_firstcall = (t, d, S) => { showSet('storage');
  const e = {P: EMILY, x: 0, z: 4.8, ry: face(0, 4.8, 0.4, 3.4)}, c = {P: CARTER, x: 0.4, z: 3.4, ry: face(0.4, 3.4, 0, 4.8)};
  const leave = S.lines[3] ? Math.min(1, Math.max(0, (t - S.lines[3].e) / 2.0)) : 0;
  if (S.lines[3] && t > S.lines[3].s - 0.3) { e.ry = Math.PI * 0 + face(0, 4.8, 0, 8); }
  pose(EMILY, {t: t * 1.1, x: 0, z: lerp(4.8, 7.6, leave), ry: e.ry, walk: leave > 0 && leave < 1 ? 1 : 0, talk: talk(S, t, 'E'), worry: 0.1, vis: leave < 1});
  actor(c, t, S, {worry: 1});
  STO.doorL.intensity = 14 * (1 - leave * 0.8);
  if (S.lines[3] && t > S.lines[3].s - 0.3) camMove(P(-1.4, 2.4, 1.6), P(-1.0, 2.3, 2.0), P(0, 2.0, 5), P(0, 1.6, 7.9), ease((t - S.lines[3].s) / (d - S.lines[3].s)), 44);
  else conv2(S, t, d, c, e, [P(2.8, 2.6, 4.6), P(2.6, 2.5, 4.4), P(0.2, 1.9, 4.2), P(0.2, 1.9, 4.2), 46]); };
// 11
SH.L_aftermath = (t, d, S) => { showSet('aptx'); policeLights(t); BG_OVR = '#ffc8a8';
  camMove(P(-8, 2.0, 8), P(-6, 2.6, 6), P(-3.5, 1.4, -2.6), P(0, 3.2, -11), ease(t / d), 46);
  const l0 = S.lines[0]; ACTIVE.post = () => labels(S, t, [[0, 'evidence', 'EVIDENCE DELIVERED'], [0, 'David', 'DAVID MILLER · ARRESTED'], [0, 'Captain', 'CAPT. SULLIVAN · SUSPENDED'], [1, 'charged', 'JAMES CARTER · CHARGED']]); };
SH.L_prison_call2 = (t, d, S) => { showSet('prison'); PRS.pic.visible = false; PRS.led.material.color.set(Math.floor(t * 2) % 2 ? '#ff2a2a' : '#5a1010');
  const pick = S.lines[1] ? t > S.lines[1].s - 0.8 : false;
  pose(CARTER_P, {t, x: -1.8, z: -1.5, ry: -Math.PI / 2, phoneR: pick, worry: 0.9, talk: talk(S, t, 'C')});
  if (!pick) camMove(P(1.6, 2.4, 4.4), P(1.2, 2.3, 3.4), P(-1.8, 1.9, -1.5), P(-1.8, 1.9, -1.5), ease(t / (S.lines[1] ? S.lines[1].s : d)), 46);
  else { cam.position.set(0.6, 2.5, -3.6); cam.lookAt(-1.8, 2.05, -1.5); cam.fov = 40; cam.updateProjectionMatrix(); }
  ACTIVE.post = () => { if (talk(S, t, 'K') && t < (S.lines[1] ? S.lines[1].e : 0)) { o.save(); o.font = `700 ${LAND ? 36 : 42}px "DejaVu Sans Mono"`; o.fillStyle = '#ffd23f'; o.textAlign = 'center'; o.fillText('3 MONTHS LATER', W / 2, LAND ? H * 0.12 : 230); o.restore(); } }; };
SH.L_photo_alive = (t, d, S) => { showSet('prison'); PRS.led.material.color.set(Math.floor(t * 2) % 2 ? '#ff2a2a' : '#5a1010');
  pose(CARTER_P, {t, x: -1.8, z: -1.5, ry: -Math.PI / 2 + Math.PI * 0.75, phoneR: true, worry: 1});
  const k = ease(t / 3); camMove(P(-0.6, 2.4, 0.4), P(0, 2.6, -4.2), P(-1.0, 2.2, -3.2), P(0, 2.62, -5.86), k, lerp(44, 20, k));
  const l1 = S.lines[1]; if (l1 && t > l1.s - 0.2) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - l1.s + 0.2, dd, S, null, () => { o.fillStyle = '#8a96a6'; o.fillRect(-330, -370, 660, 260); o.fillStyle = '#5a6070'; for (let x = -320; x < 330; x += 40) o.fillRect(x, -370, 8, 260); figure2d(0, -40, 1.25, '#556b2f', '#4a3020', '#e8c09a'); }, ''); } };
SH.L_end2 = (t, d, S) => { showSet('prison'); stnLights(1); PRS.pic.visible = false;
  pose(CARTER_P, {t, x: -1.6, z: 1.0, ry: 0.4, sit: false, worry: 1, hp: -0.1});
  pose(FIGURE, {t, x: 0.6, z: -4.6, ry: 0, vis: t > d * 0.4});
  camMove(P(-0.8, 2.3, 4.4), P(-1.2, 2.4, 3.4), P(-1.6, 2.0, 1.0), P(0.4, 2.0, -4.6), ease(t / d), 44); };
