
let BG_OVR = null;
// ================= LONG VIDEO (16:9, new staging) =================
function cardText(S, t, kind) {
  ACTIVE.draw2d = (tt, dd, SS) => { const a = Math.min(1, ease(tt / 0.5), (dd - tt) / 0.4); if (a <= 0) return;
    dim(0.5 * a); const p = SS.card.split('|'); const u = LAND ? 1 : 0.8, cy = LAND ? H * 0.44 : 860;
    o.save(); o.globalAlpha = a; o.textAlign = 'center';
    if (kind === 'chap') { o.font = `700 ${46 * u}px Poppins`; o.fillStyle = '#7fe0d0'; o.fillText(p[0], W / 2, cy - 70 * u); o.fillRect(W / 2 - 90 * u, cy - 40 * u, 180 * u, 5 * u);
      o.font = `800 ${104 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(255,200,60,0.7)'; o.shadowBlur = 40; o.fillText(p[1], W / 2, cy + 70 * u); }
    else { o.font = `600 ${44 * u}px Poppins`; o.fillStyle = 'rgba(255,245,230,0.9)'; o.fillText('SOMEONE WAS THERE  PRESENTS', W / 2, cy - 150 * u);
      o.font = `800 ${120 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(255,190,60,0.8)'; o.shadowBlur = 50; o.fillText(p[0], W / 2, cy); o.fillStyle = '#ffd23f'; o.fillText(p[1], W / 2, cy + 135 * u); }
    o.restore(); }; }
const CHAPV = {
  lobby: () => { showSet('lobby'); return [P(-7, 3.6, 6), P(-6, 3.4, 5), P(0, 3.5, -4), P(0, 3.2, -4)]; },
  suite: () => { showSet('suite'); return [P(-4.4, 2.8, 4.2), P(-3.8, 2.7, 3.6), P(2, 1.4, -3), P(2, 1.4, -3)]; },
  security: () => { showSet('security'); return [P(3.4, 2.6, 3.4), P(2.8, 2.5, 2.8), P(-0.4, 1.8, -3.8), P(-0.4, 1.8, -3.8)]; },
  office: () => { showSet('office'); return [P(-3, 2.8, 3.4), P(-2.6, 2.7, 3.0), P(0.6, 1.4, -2.6), P(0.6, 1.4, -2.6)]; },
  apt: () => { showSet('apt'); return [P(3, 2.6, 3.4), P(2.6, 2.5, 3.0), P(-1, 1.6, -3.8), P(-1, 1.6, -3.8)]; },
  garage: () => { showSet('garage'); return [P(-8, 2.2, 8), P(-6.5, 2.1, 7), P(0, 1, -2), P(0, 1, -2)]; },
};
for (const k in CHAPV) SH['Lchap_' + k] = (t, d, S) => { const [a, b, c, e] = CHAPV[k](); camMove(a, b, c, e, ease(t / d), 46); cardText(S, t, 'chap'); };
const LBL = (S, spec) => { ACTIVE.draw2d = (tt, dd, SS) => labels(SS, tt, spec); };
const at_ = (S, i, f) => { const l = S.lines[i]; return l ? l.s + (l.e - l.s) * f : 999; };
const inL = (S, t, i) => { const l = S.lines[i]; return l && t > l.s - 0.2 && t < l.e + 0.3; };
const BODYL = () => pose(BODY, {t: 0, x: BODYP.x, z: BODYP.z, ry: BODYP.ry, lying: true, floorLie: true, closed: true});

SH.L_cold = (t, d, S) => { showSet('corridor'); const w = Math.min(1, t / 9);
  pose(FIGURE, {t: t * 1.1, x: lerp(0.4, -1.2, ease((t - 6) / 3)), z: lerp(-9, -4, w), ry: w < 1 ? 0 : -Math.PI / 2, walk: w < 1 ? 0.8 : 0, vis: t < 10.5});
  camMove(P(0.8, 2.1, 9), P(0.4, 2.0, 3), P(-0.4, 1.6, -6), P(-1.4, 1.5, -4), ease(t / d), 44);
  const f = at_(S, 1, 0.6); if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => panel2d(tt - f, 'GRAND ROYAL · RESERVATIONS', ['ROOM 614', 'STATUS: SEALED', 'GUEST: MICHAEL', '       HAYES'], [2, f + 0.6]); } };
SH.Ltitle = (t, d, S) => { EXTC(t, d); camMove(P(-3, 0.8, 6), P(-2.6, 0.9, 5), P(0, 7.5, -12), P(0, 7.8, -12), ease(t / d), 50); cardText(S, t, 'title'); };
SH.L_arrive = (t, d, S) => { EXTC(t, d); const w = Math.min(1, t / 14);
  pose(HAYES, {t: t * 1.1, x: lerp(6.5, 1.0, w), z: lerp(-1.2, -7.2, w), ry: face(6.5, -1.2, 1.0, -7.2), walk: w < 1 ? 1 : 0});
  pose(RACHEL, {t: t * 1.1 + 0.4, x: lerp(7.6, 2.0, w), z: lerp(-0.2, -6.4, w), ry: face(7.6, -0.2, 2.0, -6.4), walk: w < 1 ? 1 : 0});
  pose(MANAGER, {t, x: -0.8, z: -8.8, ry: 0.4, worry: 0.6, bob: true});
  if (t < 7.5) closeOn({P: HAYES, x: lerp(6.5, 1.0, w), z: lerp(-1.2, -7.2, w), ry: face(6.5, -1.2, 1.0, -7.2)}, t, -1, 4.6, 40);
  else camMove(P(9, 2.6, 4), P(7, 2.2, 2), P(4, 2, -3), P(0.5, 2.4, -8), ease((t - 7.5) / (d - 7.5)), 46);
  LBL(S, [[0, 'Hayes', 'DET. MICHAEL HAYES'], [1, 'manager', 'GRAND ROYAL · 6:40 AM'], [2, 'Rachel', 'DET. RACHEL MORGAN']]); };
const LOB2 = {m: {P: MANAGER, x: 5.0, z: -5.4, ry: face(5.0, -5.4, 4.2, -1.6)}, c: {P: HAYES, x: 4.2, z: -1.6, ry: face(4.2, -1.6, 5.0, -5.4)}};
SH.L_lobby2 = (t, d, S) => { showSet('lobby'); const {m, c} = LOB2; actor(m, t, S, {worry: 0.7}); actor(c, t, S, {worry: 0.3});
  pose(RACHEL, {t, x: 2.9, z: -1.9, ry: face(2.9, -1.9, 5.0, -5.4), worry: 0.3, bob: true, blinks: [3, 9, 20]});
  if (inL(S, t, 5)) { const f = S.lines[5].s; camMove(P(0, 2.6, 4), P(1, 2.5, 3), P(4.6, 1.8, -4), P(4.6, 1.8, -4), ease((t - f) / 8), 44);
    ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => panel2d(tt - f, 'GUEST REGISTER', ['NAME: R. BLACKWOOD', 'CHECK-IN: 21:03', 'ROOM: 812', ''], [2, f + 5.5]); }
  else { conv3(S, t, d, c, m, [P(0.5, 2.8, 3.5), P(1, 2.7, 3), P(4.6, 1.8, -3.5), P(4.6, 1.8, -3.5), 46]);
    LBL(S, [[0, 'Detective', 'THOMAS REED · MANAGER'], [4, 'Richard', 'VICTIM: RICHARD BLACKWOOD'], [6, 'six', 'ROOM 812 → ROOM 614?']]); } };
SH.L_room614 = (t, d, S) => { showSet('room'); ROOM.hemi.intensity = 0.8; BODYL();
  const r = {P: RACHEL, x: 1.9, z: -2.0, ry: face(1.9, -2.0, -2.6, 1.0)}, c = {P: HAYES, x: -2.6, z: 1.0, ry: face(-2.6, 1.0, -2.2, -2.2)};
  pose(HAYES, {t, x: c.x, z: c.z, ry: c.ry, hp: 0.4, worry: 0.5, bob: true});
  if (inL(S, t, 2)) { actor(r, t, S, {worry: 0.5, armR: 0.6}); closeOn(r, t, 1, 4.0, 40); }
  else { pose(RACHEL, {t, x: r.x, z: r.z, ry: face(1.9, -2.0, 1.45, -3.75), hp: 0.3, worry: 0.4, bob: true}); camMove(P(-2.4, 2.0, 4.2), P(-0.8, 2.2, 3.2), P(-2.2, 0.5, -2.2), P(-2.0, 0.6, -2.6), ease(t / 11), 44); }
  const f = at_(S, 3, 0.45); if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => note2d(tt - f, 'You should|never have|come back.'); }
  else LBL(S, [[0, 'Wallet', 'WALLET: THERE'], [0, 'Watch', 'WATCH: THERE'], [1, 'key', 'ROOM KEY: GONE']]); };
SH.L_prepared = (t, d, S) => { showSet('room'); ROOM.hemi.intensity = 0.75; BODYL();
  const c = {P: HAYES, x: 0.6, z: 1.2, ry: face(0.6, 1.2, -2.0, 3.2)}, m = {P: MANAGER, x: -2.0, z: 3.2, ry: face(-2.0, 3.2, 0.6, 1.2)};
  actor(c, t, S, {worry: 0.4}); actor(m, t, S, {worry: 0.8}); pose(RACHEL, {t, x: 2.2, z: -1.2, ry: face(2.2, -1.2, -2.0, 3.2), worry: 0.4});
  if (t < S.lines[1].s - 0.2) { camMove(P(3.8, 2.2, 3.8), P(3.6, 2.4, -0.6), P(-0.2, 0.9, -2.6), P(-4.2, 1.6, 0.8), ease(t / S.lines[1].s), 46); LBL(S, [[0, 'bed', 'BED: MADE'], [0, 'curtains', 'CURTAINS: CLOSED'], [0, 'television', 'TV: OFF']]); }
  else if (inL(S, t, 5)) camMove(P(1.2, 2.8, 2.0), P(0.8, 2.9, 1.4), P(-2.2, 0.3, -2.6), P(-2.2, 0.3, -2.6), ease((t - S.lines[5].s) / 3), 44);
  else { conv3(S, t, d, c, m, [P(3.4, 2.6, 3.6), P(3.2, 2.6, 3.4), P(-0.6, 1.8, 2.2), P(-0.6, 1.8, 2.2), 46]); LBL(S, [[4, 'Richard', 'THE OWNER IS THE VICTIM']]); } };
SH.L_olivia = (t, d, S) => { showSet('lobby');
  const ol = {P: OLIVIA, x: -4.5, z: -6.1, ry: 0}, c = {P: HAYES, x: -3.4, z: -3.6, ry: face(-3.4, -3.6, -4.5, -6.1)};
  actor(ol, t, S, {worry: 0.6}); actor(c, t, S, {worry: 0.2}); pose(RACHEL, {t, x: -5.4, z: -3.4, ry: face(-5.4, -3.4, -4.5, -6.1), worry: 0.3});
  closeOn(ol, t, 1, 4.2, 40); LBL(S, [[0, 'arrived', 'OLIVIA · RECEPTION'], [1, 'six', 'HE ASKED FOR ROOM 614']]); };
const OFFP = {m: {P: MANAGER, x: 0, z: -2.7, ry: 0, sit: true, sitH: 0.55}, c: {P: HAYES, x: 1.2, z: 0.8, ry: face(1.2, 0.8, 0, -2.7)}};
SH.L_history = (t, d, S) => { showSet('office'); const {m, c} = OFFP; actor(m, t, S, {worry: 0.6}); actor(c, t, S, {worry: 0.3});
  pose(RACHEL, {t, x: -1.6, z: 0.6, ry: face(-1.6, 0.6, 0, -2.7), worry: 0.3});
  conv3(S, t, d, c, m, [P(-2.6, 2.6, 2.6), P(-2.2, 2.5, 2.2), P(0.4, 1.6, -1.6), P(0.4, 1.6, -1.6), 46], 1, -1);
  const f = at_(S, 1, 0.3), g = at_(S, 1, 0.95); if (t > f && t < g) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { photo2d(tt - f, dd, S, null, victoria2d, ''); o.save(); o.fillStyle = '#ffd23f'; o.font = '800 60px Montserrat, Poppins'; o.textAlign = 'center'; o.fillText('VICTORIA LANE · 2015', OW / 2, 430); o.restore(); }; } };
SH.L_eleanor = (t, d, S) => { showSet('suite');
  const el = {P: ELEANOR, x: -2.0, z: -3.0, ry: face(-2.0, -3.0, 0.4, -0.4)}, c = {P: HAYES, x: 0.4, z: -0.4, ry: face(0.4, -0.4, -2.0, -3.0)};
  actor(el, t, S, {worry: talk(S, t, 'EL') ? 0.8 : 0.5}); actor(c, t, S, {worry: 0.3});
  if (t < S.lines[1].s - 0.2) { camMove(P(3.6, 2.6, 3.6), P(2.8, 2.5, 2.8), P(-2, 1.8, -3), P(-2, 2.0, -3), ease(t / 3.4), 44); LBL(S, [[0, 'Eleanor', 'ELEANOR BLACKWOOD · WIFE']]); return; }
  conv3(S, t, d, c, el, [P(3, 2.6, 2), P(2.6, 2.6, 1.8), P(-0.8, 1.8, -1.8), P(-0.8, 1.8, -1.8), 46], 1, -1);
  const f = at_(S, 4, 0.5); if (t > f && t < S.lines[4].e + 0.6) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => note2d(tt - f, 'The woman|from Room 614|is still alive.'); } };
SH.L_cctv = (t, d, S) => { const l2 = S.lines[2];
  if (t < l2.s - 0.2) { showSet('lobby'); const daniel = t > 4.5, w = Math.min(1, (t - (daniel ? 4.5 : 0)) / 6);
    pose(daniel ? DANIEL : BODY, {t: t * 1.1, x: lerp(1.2, 5.0, w), z: lerp(6.0, -6.0, w), ry: face(1.2, 6.0, 5.0, -6.0), walk: w < 1 ? 0.8 : 0, armR: daniel ? 0.2 : 0});
    camMove(P(-5.5, 4.4, 5.5), P(-5.5, 4.4, 5.5), P(1.5, 1.2, 2.5), P(4.0, 1.2, -3), ease(t / 10), 52);
    ACTIVE.post = (q) => cctvH('CAM 02 · LOBBY', q, '21', daniel ? 47 : 3); LBL(S, [[0, 'nine oh', 'RICHARD · 21:03'], [0, 'this man', 'UNKNOWN MAN · 21:47']]); }
  else { showSet('security'); for (const s of SEC.scr) s.material.color.set('#c8d0d8');
    const r = {P: RACHEL, x: -1.2, z: -1.6, ry: face(-1.2, -1.6, 1.2, -0.8)}, c = {P: HAYES, x: 1.2, z: -0.8, ry: face(1.2, -0.8, -1.2, -1.6)};
    actor(r, t, S, {worry: 0.5}); actor(c, t, S, {worry: 0.5});
    if (inL(S, t, 3)) closeOn(r, t, -1, 4.0, 40); else camMove(P(3.4, 2.4, 2.6), P(3.0, 2.3, 2.2), P(-0.6, 1.8, -3.6), P(-0.6, 1.8, -3.6), ease((t - l2.s) / 7), 44);
    LBL(S, [[2, 'Daniel', 'DANIEL FOSTER · EX-ASSISTANT'], [2, 'vanished', 'MISSING 6 MONTHS'], [3, 'eight', 'ROOM 812']]); } };
SH.L_812 = (t, d, S) => { showSet('room'); ROOM.bed.children[2].material.color.set('#1f6f7a'); ROOM.curt.visible = false;
  const op = at_(S, 0, 0.6); if (t > op) { ROOM.wdoor.visible = false; ROOM.suit.position.z = 0.7; }
  const r = {P: RACHEL, x: 1.4, z: 0.4, ry: face(1.4, 0.4, 3.6, 2.6)}, c = {P: HAYES, x: 2.4, z: 1.2, ry: face(2.4, 1.2, 3.6, 2.6)};
  actor(r, t, S, {worry: 0.6}); pose(HAYES, {t, x: c.x, z: c.z, ry: c.ry, hp: 0.25, worry: 0.6, armR: t > op ? 0.8 : 0, bob: true});
  if (inL(S, t, 2)) { r.ry = face(1.4, 0.4, 2.4, 1.2); actor(r, t, S, {worry: 0.8}); closeOn(r, t, -1, 4.0, 40); return; }
  camMove(P(-2.4, 2.4, 3.0), P(-1.6, 2.3, 3.0), P(-0.4, 1.4, -2.6), P(3.4, 1.0, 2.6), ease(t / op), 46);
  const f = at_(S, 1, 0.05), n = at_(S, 1, 0.45);
  if (t > f && t < S.lines[1].e + 0.4) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { if (tt < n) photo2d(tt - f, dd, S, null, victoria2d, ''); else panel2d(tt - n, 'THE DAILY POST · 2015', ['HOTEL OWNER CLEARED', 'AFTER MYSTERIOUS', 'DEATH OF', 'FEMALE GUEST'], [0, n + 0.3], '#ffd23f'); }; }
  else if (t > S.lines[3].s - 0.2) { const g = S.lines[3].s; ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { photo2d(tt - g, dd, S, null, () => { figure2d(-110, -30, 1.15, '#2a2a35', '#6a6a6a', '#e8c09a'); figure2d(110, -30, 1.15, '#1f8a5a', '#120c10', '#f3d3b8', true); }, '');
    o.save(); o.fillStyle = '#ffd23f'; o.font = '800 56px Montserrat, Poppins'; o.textAlign = 'center'; o.fillText('SECRETARY · MISTRESS', OW / 2, 430); o.restore(); }; } };
SH.L_thomas = (t, d, S) => { showSet('office'); const {m, c} = OFFP; actor(m, t, S, {worry: 0.7}); actor(c, t, S, {worry: 0.4});
  conv3(S, t, d, c, m, [P(2.8, 2.6, 2.4), P(2.4, 2.5, 2.0), P(0.4, 1.6, -1.6), P(0.4, 1.6, -1.6), 46], -1, 1); };
SH.L_keycard = (t, d, S) => { showSet('security'); for (const s of SEC.scr) s.material.color.set(['#7fd0ff', '#5ad8c0'][Math.floor(t * 2) % 2]);
  pose(RACHEL, {t, x: -0.8, z: -1.8, ry: Math.PI, sit: true, sitH: 0.55}); pose(HAYES, {t, x: 0.9, z: -1.2, ry: Math.PI + 0.2, worry: 0.6});
  camMove(P(2.4, 2.4, 2.4), P(1.6, 2.2, 1.4), P(0, 1.6, -3.6), P(0, 1.8, -3.9), ease(t / d), 44);
  const f = at_(S, 1, 0.0); if (t > f && t < S.lines[2].s - 0.2) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => panel2d(tt - f, 'KEY CARD LOG · 6F', ['22:12  812  R.BLACKWOOD', '22:30  TIME OF DEATH', '22:45  614  R.BLACKWOOD', '       ROOM 614: DISABLED'], [2, f + 2]); }
  else LBL(S, [[0, 'ten thirty', 'TIME OF DEATH · 22:30'], [2, 'overridden', 'MANUAL OVERRIDE'], [2, 'Thomas', 'THOMAS REED']]); };
SH.L_office_empty = (t, d, S) => { showSet('office'); OFF.ph.scr.material.color.set(Math.floor(t * 2) % 2 ? '#7fd0ff' : '#1a2a4a');
  pose(RACHEL, {t, x: 0.9, z: -0.9, ry: face(0.9, -0.9, 0, -1.8), hp: 0.4, armR: t > S.lines[1].s ? 0.9 : 0, talk: talk(S, t, 'R'), worry: 0.5});
  pose(HAYES, {t, x: 1.6, z: 0.6, ry: face(1.6, 0.6, 0, -1.8), worry: 0.5});
  if (t < S.lines[2].s) camMove(P(-2.8, 2.6, 3.0), P(-2.2, 2.4, 2.0), P(0, 1.2, -2.2), P(-0.4, 1.2, -1.6), ease(t / S.lines[2].s), 44);
  else { camMove(P(-2.2, 2.4, 2.0), P(-2.2, 2.4, 2.0), P(-0.4, 1.2, -1.6), P(-0.4, 1.2, -1.6), 0, 44); const f = S.lines[2].s, z = at_(S, 2, 0.75);
    ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { photo2d(tt - f, dd, S, null, reflectPhoto, ''); if (tt > z) { const k = ease((tt - z) / 0.5); o.save(); o.strokeStyle = '#ff3a50'; o.lineWidth = 8; o.globalAlpha = k; o.beginPath(); o.arc(OW / 2 + 190, 900 - 135, 150, 0, 7); o.stroke(); o.restore(); }
      if (tt > S.lines[3].s) { o.save(); o.fillStyle = '#ffd23f'; o.font = '800 56px Montserrat, Poppins'; o.textAlign = 'center'; o.fillText('ELEANOR · NEWBORN BABY', OW / 2, 430); o.restore(); } }; } };
SH.L_hospital = (t, d, S) => { showSet('office'); camMove(P(0.6, 2.2, 1.2), P(1.4, 2.0, 0), P(2.2, 2.0, -3.8), P(2.2, 2.0, -3.8), ease(t / d), 40);
  ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => panel2d(tt, 'CITY HOSPITAL · 2015', ['MOTHER: E. BLACKWOOD', 'BABY GIRL: DECEASED', 'DEATH CERT: NONE', 'BURIAL: NONE'], [2, S.lines[1] ? S.lines[1].s : 99]); };
SH.L_el_baby = (t, d, S) => { showSet('suite');
  const el = {P: ELEANOR, x: -1.5, z: -0.8, ry: Math.PI / 2, sit: true, sitH: 0.55}, c = {P: HAYES, x: 1.4, z: 0.2, ry: face(1.4, 0.2, -1.5, -0.8)};
  actor(el, t, S, {worry: 1}); actor(c, t, S, {worry: 0.5});
  conv3(S, t, d, c, el, [P(0.6, 2.4, 3.6), P(0.2, 2.4, 3.2), P(-0.6, 1.6, -0.6), P(-0.6, 1.6, -0.6), 46], -1, 1);
  LBL(S, [[2, 'adopted', 'ADOPTED UNDER A FALSE NAME'], [3, 'Victoria', 'VICTORIA ARRANGED IT'], [5, 'Thomas', 'THOMAS HELPED']]); };
SH.L_daniel = (t, d, S) => { showSet('apt');
  const df = {P: DANIEL, x: 0, z: -2.3, ry: 0, sit: true, sitH: 0.55}, c = {P: HAYES, x: 2.2, z: -0.2, ry: face(2.2, -0.2, 0, -2.3)};
  actor(df, t, S, {worry: 0.4}); actor(c, t, S, {worry: 0.3}); pose(RACHEL, {t, x: -2.2, z: -0.4, ry: face(-2.2, -0.4, 0, -2.3), worry: 0.3});
  if (t < S.lines[1].s - 0.2) { camMove(P(-3.2, 2.6, 3.2), P(-2.6, 2.4, 2.6), P(-1, 1.8, -3.9), P(0, 1.5, -2.3), ease(t / S.lines[1].s), 46); LBL(S, [[0, 'photographs', 'WALL OF VICTORIA']]); return; }
  conv3(S, t, d, c, df, [P(3, 2.4, 2.4), P(2.6, 2.4, 2.0), P(0, 1.5, -1.6), P(0, 1.5, -1.6), 46], -1, 1);
  LBL(S, [[4, 'sister', 'VICTORIA\'S BROTHER'], [7, 'Thomas', 'WHERE WAS THOMAS?']]); };
SH.L_garage = (t, d, S) => { showSet('garage');
  const m = {P: MANAGER, x: 1.6, z: -0.6, ry: face(1.6, -0.6, 2.4, 2.6)}, c = {P: HAYES, x: 2.4, z: 2.6, ry: face(2.4, 2.6, 1.6, -0.6)};
  actor(m, t, S, {worry: 0.9}); actor(c, t, S, {worry: 0.4}); pose(RACHEL, {t, x: 3.8, z: 1.8, ry: face(3.8, 1.8, 1.6, -0.6), worry: 0.4, armR: 0.5});
  if (t < S.lines[2].s - 0.2) { camMove(P(-6, 2.0, 6), P(-3.6, 1.9, 4.2), P(0, 1.2, -2), P(0.6, 1.2, -1.6), ease(t / 6), 46);
    const f = S.lines[1].s; if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => panel2d(tt - f, 'PASSENGER SEAT', ['OLD DOCUMENTS', 'A PHOTOGRAPH', 'HOSPITAL BRACELET', ''], [2, at_(S, 1, 0.7)]); }
    else LBL(S, [[0, 'Two', '02:15 AM · GARAGE']]); return; }
  conv3(S, t, d, c, m, [P(5, 2.4, 3), P(4.6, 2.3, 2.6), P(1.6, 1.8, 0), P(1.6, 1.8, 0), 46], 1, -1);
  LBL(S, [[5, 'Eleanor', 'ELEANOR?']]); };
SH.L_mirror = (t, d, S) => { showSet('suite'); if (t > at_(S, 1, 0.3)) STE.mirror.material = STE.lipMat;
  if (inL(S, t, 2)) { pose(HAYES, {t, x: 1.0, z: -1.2, ry: face(1.0, -1.2, 0, 2), phoneR: true, worry: 0.9, bob: true}); closeOn({P: HAYES, x: 1.0, z: -1.2, ry: face(1.0, -1.2, 0, 2)}, t, 1, 4.0, 40);
    ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phone2d(tt, 'RACHEL', 'CALLING…', false); return; }
  pose(HAYES, {t, x: 2.4, z: -1.6, ry: Math.PI + 0.2, worry: 0.8});
  camMove(P(-2.6, 2.4, 3.0), P(0.6, 2.2, 0.4), P(2.8, 1.6, -4.8), P(3.0, 1.9, -4.9), ease(t / 7.5), 44); };
SH.L_reveal = (t, d, S) => { showSet('room'); FILEB.visible = true; ROOM.hemi.intensity = 0.85;
  const r = {P: RACHEL, x: 1.6, z: -0.6, ry: face(1.6, -0.6, -0.8, 1.4)}, c = {P: HAYES, x: -0.8, z: 1.4, ry: face(-0.8, 1.4, 1.6, -0.6)};
  actor(r, t, S, {worry: 0.7}); actor(c, t, S, {worry: 0.7});
  if (t < S.lines[1].s - 0.2) { camMove(P(-3.4, 2.6, 2.2), P(2.6, 2.6, 1.4), P(0, 0.6, -2.4), P(0.2, 0.7, -2.2), ease(t / S.lines[1].s), 44); LBL(S, [[0, 'clothes', 'HER CLOTHES'], [0, 'ring', 'WEDDING RING'], [0, 'case', 'CASE FILE · 2015']]); return; }
  if (t > S.lines[3].s - 0.2) { const g = S.lines[3].s; closeOn(c, t, 1, 4.4, 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { photo2d(tt - g, dd, S, null, victoria2d, ''); o.save(); o.fillStyle = '#ffd23f'; o.font = '800 56px Montserrat, Poppins'; o.textAlign = 'center'; o.fillText('"ELEANOR" WAS VICTORIA', OW / 2, 430); o.restore(); }; return; }
  conv3(S, t, d, c, r, [P(3, 2.6, 3), P(2.8, 2.6, 2.8), P(0.4, 1.8, 0.4), P(0.4, 1.8, 0.4), 46], 1, -1);
  const f = at_(S, 1, 0.6); if (t > f && t < S.lines[1].e + 0.5) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => panel2d(tt - f, 'DENTAL RECORDS · 2015', ['CASE: ROOM 614', 'FILED AS: VICTORIA LANE', 'MATCH: ELEANOR', '       BLACKWOOD'], [2, f + 0.8]); } };
SH.L_dental = (t, d, S) => { const l2 = S.lines[2];
  if (t < l2.s - 0.2) { showSet('security'); pose(HAYES, {t, x: 0.4, z: -1.4, ry: Math.PI, worry: 0.8}); camMove(P(-2.6, 2.4, 2.4), P(-2.0, 2.3, 1.8), P(0.4, 1.8, -3.6), P(0.4, 1.8, -3.6), ease(t / 8), 44);
    const f = at_(S, 1, 0.3); if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => panel2d(tt - f, 'FORENSICS · BODY 614', ['ASSUMED: R. BLACKWOOD', 'DENTAL MATCH:', 'THOMAS REED', ''], [2, at_(S, 1, 0.75)]); } }
  else { showSet('garage'); const m = {P: MANAGER, x: 1.6, z: -0.6, ry: face(1.6, -0.6, 2.4, 2.6)}; pose(MANAGER, {t, x: m.x, z: m.z, ry: m.ry, worry: 0.2, smile: true, bob: true});
    closeOn(m, t, 1, 4.4, 40); ACTIVE.filter = 'grayscale(0.7) contrast(1.1)'; LBL(S, [[2, 'elevator', 'THE "MANAGER"…'], [2, 'garage', '…WAS RICHARD BLACKWOOD']]); } };
SH.L_arrest = (t, d, S) => { const l2 = S.lines[2];
  if (t < l2.s - 0.2) { EXTC(t, d); const w = Math.min(1, t / 12);
    pose(MANAGER, {t: t * 1.1, x: 0, z: lerp(-9, -3.6, w), ry: 0, walk: w < 1 ? 1 : 0, armR: -0.4, armL: -0.4, worry: 0.6});
    pose(HAYES, {t: t * 1.1, x: -1.1, z: lerp(-9.6, -4.2, w), ry: 0, walk: w < 1 ? 1 : 0}); pose(RACHEL, {t: t * 1.1, x: 1.1, z: lerp(-9.6, -4.2, w), ry: 0, walk: w < 1 ? 1 : 0});
    camMove(P(-4, 2.0, 4), P(-3, 2.0, 2.6), P(0, 1.8, -8), P(0, 1.8, -3.6), ease(t / d * 1.4), 46); LBL(S, [[0, 'arrested', 'RICHARD BLACKWOOD · ARRESTED']]); }
  else { showSet('suite'); BG_OVR = '#0e0c14'; camMove(P(-3, 2.2, 3), P(-1.8, 2.0, 1.6), P(-2, 1.8, -4.8), P(-2, 1.9, -4.8), ease((t - l2.s) / 7), 44); LBL(S, [[2, 'vanished', 'VICTORIA · VANISHED']]); } };
SH.L_package = (t, d, S) => { showSet('office'); PKG.visible = true;
  pose(HAYES, {t, x: 0, z: -2.7, ry: 0, sit: true, sitH: 0.55, hp: 0.35, worry: 0.6, armR: 0.9, bob: true, blinks: [2, 7, 12]});
  camMove(P(-2.2, 2.4, 1.2), P(-1.6, 2.2, 0.8), P(0.2, 1.2, -1.7), P(0.2, 1.4, -1.9), ease(t / 5), 42);
  const f = at_(S, 0, 0.6), g = S.lines[1].s, b = at_(S, 1, 0.6);
  if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { if (tt < g) panel2d(tt - f, 'KEY CARD', ['', '   GRAND ROYAL', '   ROOM  614', ''], [2, f + 0.6]);
    else photo2d(tt - g, dd, S, b - g, () => { figure2d(-80, -30, 1.2, '#1f8a5a', '#120c10', '#f3d3b8', true); figure2d(150, 60, 0.75, '#ffd23f', '#3a2218', '#f3d3b8', true); }, 'You found the body.|But you never|found the woman.'); }; } };
SH.L_booking = (t, d, S) => { showSet('lobby'); BG_OVR = '#0e0c14';
  const c = {P: HAYES, x: -4.5, z: -3.8, ry: Math.PI}; pose(HAYES, {t, x: c.x, z: c.z, ry: c.ry, worry: 0.8, bob: true, blinks: [3, 9, 15]});
  if (t > S.lines[2].s - 0.2) { c.ry = Math.PI * 0.85; pose(HAYES, {t, x: c.x, z: c.z, ry: c.ry, worry: 1, bob: true}); closeOn(c, t, 1, 4.0, 40); return; }
  camMove(P(-1.4, 2.6, 0.4), P(-2.6, 2.4, -0.8), P(-4.5, 1.6, -5.4), P(-4.5, 1.6, -5.4), ease(t / 6), 44);
  const f = at_(S, 0, 0.6); if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => panel2d(tt - f, 'RESERVATIONS', ['ROOM 614', 'BOOKED: 3 DAYS BEFORE', 'GUEST: MICHAEL', '       HAYES'], [2, at_(S, 1, 0.6)]); } };
