
// ================= shots: utils =================
const P = V;
const SH = {};
let ACTIVE = null;
const talk = (S, t, ...who) => S.lines.some(l => who.includes(l.spk) && t >= l.s && t <= l.e);
const curSpk = (S, t) => { const l = S.lines.find(l => t >= l.s - 0.15 && t <= l.e + 0.35); return l ? l.spk : null; };
const SPK = {C: CARTER, E: EMILY, D: DAVID, A: ANNA, MS: SULLIVAN, RC: RECEPT};
const face = (fx, fz, tx, tz) => Math.atan2(tx - fx, tz - fz);
function headY(sp) { return (sp.sit ? (sp.sitH || 0.55) + 1.55 : 2.5) * (sp.P.opt.scale || 1); }
function conv2(S, t, d, a, b, wide) {
  const who = curSpk(S, t); const [A, Bb] = who && SPK[who] === b.P ? [b, a] : who && SPK[who] === a.P ? [a, b] : [null, null];
  if (!A) { camMove(wide[0], wide[1], wide[2], wide[3], ease(t / d), wide[4] || 40); return; }
  const dx = Bb.x - A.x, dz = Bb.z - A.z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
  const side = A === a ? 1 : -1, rx = -uz * side, rz = ux * side, drift = (t % 30) * 0.004;
  let vx = ux * 0.75 + rx * 0.66, vz = uz * 0.75 + rz * 0.66; const n = Math.hypot(vx, vz); vx /= n; vz /= n; const D = LAND ? 3.4 : 4.4;
  cam.position.set(A.x + vx * D, headY(A) + 0.15, A.z + vz * D + drift); cam.lookAt(A.x, headY(A) - (LAND ? 0.3 : 0.55), A.z); cam.fov = 40; cam.updateProjectionMatrix();
}
function actor(sp, t, S, extra = {}) { const k = Object.keys(SPK).find(k => SPK[k] === sp.P); pose(sp.P, {t, x: sp.x, z: sp.z, ry: sp.ry, sit: sp.sit, sitH: sp.sitH, bob: true, blinks: [1.7, 4.3, 7.9, 11.2], talk: k ? talk(S, t, k) || (k === 'C' && false) : false, ...extra}); }
function closeOn(sp, t, side = 1, dist = 4.3, fov = 40) { const ry = sp.ry; const fx = Math.sin(ry), fz = Math.cos(ry); const rx = Math.cos(ry), rz = -Math.sin(ry); const y = headY(sp);
  cam.position.set(sp.x + fx * dist + rx * 0.8 * side, y + 0.15, sp.z + fz * dist + rz * 0.8 * side + (t % 30) * 0.004); cam.lookAt(sp.x, y - (LAND ? 0.3 : 0.55), sp.z); cam.fov = fov; cam.updateProjectionMatrix(); }
function ring(obj, t) { obj.rotation.z = Math.sin(t * 50) * (Math.sin(t * 6) > 0 ? 0.06 : 0); }
// phone screen overlay: incoming call / message
function phone2d(t, name, sub, ringing, msg) {
  dim(0.45); const k = ease(Math.min(1, t / 0.5)); o.save(); o.translate(OW / 2, 900 + (1 - k) * 200);
  o.fillStyle = '#111218'; rr(-250, -470, 500, 940, 60); o.fill(); const g = o.createLinearGradient(0, -440, 0, 440); g.addColorStop(0, msg ? '#1c2540' : '#2a1a4a'); g.addColorStop(1, msg ? '#0f1424' : '#0e1a3a'); o.fillStyle = g; rr(-230, -445, 460, 890, 46); o.fill();
  o.textAlign = 'center'; o.fillStyle = 'rgba(255,255,255,0.7)'; o.font = '600 30px Poppins'; o.fillText(sub, 0, -360);
  if (!msg) { o.fillStyle = '#ffffff'; o.font = '800 52px Montserrat, Poppins'; name.split('|').forEach((l, i) => o.fillText(l, 0, -250 + i * 62));
    const p = ringing ? 1 + 0.08 * Math.sin(t * 12) : 1; o.fillStyle = '#ffffff22'; o.beginPath(); o.arc(0, 20, 120 * p, 0, 7); o.fill(); o.fillStyle = '#6a7ab0'; o.beginPath(); o.arc(0, 20, 90, 0, 7); o.fill();
    o.fillStyle = '#ffffff'; o.font = '800 80px Montserrat'; o.fillText('?', 0, 48);
    o.fillStyle = '#ff4d5a'; o.beginPath(); o.arc(-120, 320, 52, 0, 7); o.fill(); o.fillStyle = '#3ddc84'; o.beginPath(); o.arc(120, 320, 52, 0, 7); o.fill(); }
  else { o.fillStyle = '#ffffff'; o.font = '700 34px Poppins'; o.fillText(name, 0, -280); o.textAlign = 'left'; o.fillStyle = '#2f3b66'; rr(-200, -200, 380, 60 + msg.split('|').length * 56, 30); o.fill();
    o.fillStyle = '#ffffff'; o.font = '600 42px Poppins'; msg.split('|').forEach((l, i) => o.fillText(l, -170, -138 + i * 56)); }
  o.restore();
}
function clock2d(t, from, to, dur) { const k = Math.min(1, Math.max(0, t / dur)); const m = Math.round(from + (to - from) * k); const hh = Math.floor(m / 60), mm = m % 60;
  o.save(); o.font = `800 ${LAND ? 120 : 150}px "DejaVu Sans Mono"`; o.textAlign = 'center'; o.fillStyle = '#ff4d5a'; o.shadowColor = 'rgba(255,60,80,0.8)'; o.shadowBlur = 30;
  o.fillText(`${hh}:${String(mm).padStart(2, '0')} PM`, W / 2, LAND ? H * 0.22 : 480); o.restore(); }
function RESET() { if (typeof BG_OVR !== 'undefined') BG_OVR = null; STN.ed.scr.material.color.set('#7fd0ff'); STN.cd.scr.material.color.set('#7fd0ff'); STO.doorL.intensity = 14; HOUSE.phone.rotation.z = 0; STN.phone.rotation.z = 0; STN.mob.scr.material.color.set('#1a2a4a'); APT.phone.scr.material.color.set('#1a2a4a'); houseLights(1); stnLights(1); STN.cd.drawer.position.z = 0; RST.env.visible = true; PRS.pic.visible = true; }

// ================= EP1 =================
SH.ph_ring = (t, d, S) => { showSet('station'); stnLights(0.35); STN.mob.scr.material.color.set(Math.floor(t * 3) % 2 ? '#7fd0ff' : '#2a4a8a'); ring(STN.mob, t);
  pose(CARTER, {t, x: -3.0, z: -0.9, ry: 0, sit: true, sitH: 0.55, hp: 0.35, worry: 0.6});
  camMove(P(-1.6, 1.6, 1.6), P(-2.6, 1.5, 1.2), P(-3.5, 1.1, 0.2), P(-3.5, 1.1, 0.2), ease(t / d), 38); };
SH.house_david = (t, d, S) => { showSet('house');
  const dv = {P: DAVID, x: -0.8, z: -2.9, ry: 0.2, sit: true, sitH: 0.55}, c = {P: CARTER, x: 0.8, z: -0.3, ry: face(0.8, -0.3, -0.8, -2.9)};
  actor(dv, t, S, {worry: 1, bob: true}); actor(c, t, S, {worry: 0.2}); pose(ANNA, {t, x: 3.4, z: -3.6, ry: face(3.4, -3.6, -0.8, -2.9), worry: 0.3, bob: true, blinks: [2, 6]});
  if (S.lines[0] && t < S.lines[0].e + 0.3) closeOn(c, t, 1, 4.3, 40); else conv2(S, t, d, c, dv, [P(-3.4, 2.7, 2.6), P(-3.0, 2.6, 2.2), P(0.4, 1.7, -1.4), P(0.4, 1.7, -1.4), 48]); };
SH.house_anna = (t, d, S) => { showSet('house');
  const an = {P: ANNA, x: 3.4, z: -3.6, ry: face(3.4, -3.6, 1.2, -1.2)}, c = {P: CARTER, x: 1.2, z: -1.2, ry: face(1.2, -1.2, 3.4, -3.6)};
  actor(an, t, S, {worry: 0.2}); actor(c, t, S, {worry: 0.2}); pose(DAVID, {t, x: -0.8, z: -2.9, ry: 0.6, sit: true, sitH: 0.55, worry: 1});
  conv2(S, t, d, c, an, [P(0, 2.6, 2), P(0.2, 2.5, 1.6), P(3, 1.8, -3), P(3, 1.8, -3), 44]); };
SH.clock_1130 = (t, d, S) => { showSet('house'); houseLights(0.45);
  pose(DAVID, {t, x: -1.3, z: -2.9, ry: 0, sit: true, sitH: 0.55, worry: 1, blinks: [2, 5]}); pose(ANNA, {t, x: -0.3, z: -2.9, ry: 0, sit: true, sitH: 0.55, worry: 0.4, blinks: [3, 6]});
  camMove(P(-0.8, 2.4, 2.6), P(-0.8, 2.3, 2.0), P(-0.8, 1.6, -2.9), P(-0.8, 1.6, -2.9), ease(t / d), 50);
  const l0 = S.lines[0]; ACTIVE.post = (tt) => { if (!l0 || tt < l0.e) clock2d(tt, 23 * 60 + 25 - 12 * 60, 23 * 60 + 31 - 12 * 60, l0 ? l0.e : d); }; };
SH.carter_call = (t, d, S) => { showSet('station'); STN.mob.scr.material.color.set('#7fd0ff');
  pose(CARTER, {t, x: -3.0, z: -0.6, ry: 0, phoneR: true, worry: talk(S, t, 'K') ? 0.8 : 0.5, bob: true});
  camMove(P(-1.6, 2.5, 2.2), P(-2.0, 2.4, 1.8), P(-3.0, 2.2, -0.6), P(-3.0, 2.2, -0.6), ease(t / d), 42);
  ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => phone2d(tt, 'UNKNOWN|NUMBER', 'WED · 07:15', talk(SS, tt, 'K') || tt < 0.8); };
SH.apt_body = (t, d, S) => { showSet('apt');
  pose(PETER, {t, x: -0.6, z: -0.4, ry: Math.PI / 2 + 0.4, lying: true, floorLie: true, closed: true});
  const w = Math.min(1, t / 2.6); pose(CARTER, {t: t * 1.1, x: lerp(-0.5, 0.6, w), z: lerp(3.6, 1.4, w), ry: face(-0.5, 3.6, -0.6, -0.4), walk: w < 1 ? 1 : 0, worry: 0.6});
  pose(EMILY, {t: t * 1.1, x: lerp(-1.4, -1.6, w), z: lerp(4.0, 2.2, w), ry: face(-1.4, 4.0, -0.6, -0.4), walk: w < 1 ? 1 : 0, worry: 0.7});
  const l1 = S.lines[1]; if (l1 && t > l1.s - 0.3) camMove(P(3.2, 2.1, 0.4), P(2.9, 1.9, -0.2), P(1.8, 1.0, -1.7), P(1.8, 1.0, -1.7), ease((t - l1.s) / 2), 40);
  else camMove(P(-3.4, 2.6, 2.4), P(-3.0, 2.4, 1.8), P(-0.6, 0.6, -0.4), P(-0.4, 0.8, -0.4), ease(t / d), 46); };
SH.apt_phone = (t, d, S) => { showSet('apt'); APT.phone.scr.material.color.set('#7fd0ff');
  pose(PETER, {t, x: -0.6, z: -0.4, ry: Math.PI / 2 + 0.4, lying: true, floorLie: true, closed: true});
  pose(EMILY, {t, x: 0.9, z: -0.6, ry: face(0.9, -0.6, 1.8, -1.7), talk: talk(S, t, 'E'), worry: 0.8, hp: 0.3});
  pose(CARTER, {t, x: 2.6, z: -0.6, ry: face(2.6, -0.6, 1.8, -1.7), worry: 0.7, hp: 0.3});
  if (talk(S, t, 'E')) { cam.position.set(1.4, 2.6, 3.0); cam.lookAt(0.9, 1.95, -0.6); cam.fov = 42; cam.updateProjectionMatrix(); }
  else camMove(P(2.2, 1.8, -0.2), P(2.0, 1.6, -0.6), P(1.8, 1.0, -1.7), P(1.8, 1.0, -1.7), ease(t / d), 38);
  ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => { if (!talk(SS, tt, 'E')) phone2d(tt, 'PRIVATE · 07:14', 'NEW MESSAGE', false, 'You arrived|exactly when|I expected.'); }; };
SH.endcard = (t, d, S) => { showSet('station'); stnLights(0.3); STN.mob.scr.material.color.set(Math.floor(t * 3) % 2 ? '#7fd0ff' : '#2a4a8a'); ring(STN.mob, t);
  pose(FIGURE, {t, x: 5.2, z: -4.6, ry: -0.5});
  camMove(P(-1.4, 2.2, 3.6), P(-1.2, 2.3, 3.0), P(-3.4, 1.2, 0.2), P(4, 1.8, -4.5), ease(t / d), 46);
  ACTIVE.draw2d = (tt, dd, SS) => { dim(0.4); const parts = SS.card.split('|'); const a = ease(tt / 0.5); const u = LAND ? 0.9 : 1, cy = LAND ? H * 0.40 : 860;
    o.save(); o.globalAlpha = a; o.textAlign = 'center'; o.font = `800 ${96 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(255,80,100,0.7)'; o.shadowBlur = 40; o.fillText(parts[0], W / 2, cy); o.shadowBlur = 0;
    o.font = `700 ${70 * u}px Poppins`; o.fillStyle = '#ff8aa0'; if (parts[1]) o.fillText(parts[1], W / 2, cy + 120 * u);
    o.font = `600 ${54 * u}px Poppins`; o.fillStyle = '#ffd23f'; if (parts[2]) o.fillText(parts[2], W / 2, cy + 220 * u);
    o.font = `500 ${40 * u}px Poppins`; o.fillStyle = 'rgba(235,240,255,0.85)'; o.fillText('SOMEONE WAS THERE', W / 2, LAND ? H * 0.86 : 1300); o.restore(); }; };
// ================= EP2 =================
SH.station_board = (t, d, S) => { showSet('station');
  pose(CARTER, {t, x: -2.0, z: -4.2, ry: Math.PI + 0.4, worry: 0.5, armR: t > 2 ? 1.2 : 0});
  camMove(P(0.6, 2.4, -1.4), P(0.2, 2.3, -2.0), P(-2.6, 2.0, -5.9), P(-3.0, 2.0, -5.9), ease(t / d), 46); };
SH.house_david2 = (t, d, S) => { showSet('house'); houseLights(0.85);
  const dv = {P: DAVID, x: -0.8, z: -2.9, ry: 0.15, sit: true, sitH: 0.55}, c = {P: CARTER, x: -0.6, z: -0.3, ry: face(-0.6, -0.3, -0.8, -2.9), sit: false};
  actor(dv, t, S, {worry: 0.8}); actor(c, t, S, {worry: 0.4});
  conv2(S, t, d, c, dv, [P(2.6, 2.6, 2.4), P(2.2, 2.5, 2.0), P(-0.8, 1.6, -1.6), P(-0.8, 1.6, -1.6), 44]);
  const l0 = S.lines[0]; if (l0 && t < l0.e + 0.6) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt, dd, S, null, () => figure2d(0, -30, 1.4, '#4a4a5a', '#1a1414', '#d9a57f'), ''); } };
SH.file_note = (t, d, S) => { showSet('storage');
  pose(CARTER, {t, x: -0.3, z: 3.4, ry: Math.PI, hp: 0.4, armR: 1.0, worry: 0.5});
  camMove(P(1.6, 2.6, 4.6), P(1.2, 2.4, 4.2), P(-0.3, 1.1, 2.3), P(-0.3, 1.1, 2.3), ease(t / d), 42);
  const l1 = S.lines[1]; if (l1 && t > l1.s - 0.4) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => note2d(tt - (l1.s - 0.4), 'The caller|always knows|who dies next.'); } };
SH.captain = (t, d, S) => { showSet('captain');
  const ms = {P: SULLIVAN, x: 0.4, z: -2.7, ry: 0, sit: true, sitH: 0.55}, c = {P: CARTER, x: 0.9, z: 0.4, ry: face(0.9, 0.4, 0.4, -2.7)};
  const stand = S.lines[2] && t > S.lines[2].s - 0.6; if (stand) { ms.sit = false; ms.x = 2.0; ms.z = -2.8; ms.ry = face(2.0, -2.8, 0.9, 0.4); }
  actor(ms, t, S, {worry: 0.4}); actor(c, t, S, {worry: 0.3});
  conv2(S, t, d, c, ms, [P(-2.4, 2.6, 2.6), P(-2.0, 2.5, 2.2), P(0.5, 1.6, -1.6), P(0.5, 1.6, -1.6), 44]); };
SH.own_voice = (t, d, S) => { showSet('station'); stnLights(0.4); const l1 = S.lines[1];
  const ringing = !l1 || t < l1.s - 0.4; STN.mob.scr.material.color.set(Math.floor(t * 3) % 2 ? '#7fd0ff' : '#2a4a8a'); if (ringing) ring(STN.mob, t);
  pose(CARTER, {t, x: -3.0, z: -0.9, ry: 0, sit: true, sitH: 0.55, phoneR: !ringing, worry: ringing ? 0.4 : 1});
  if (ringing) camMove(P(-1.8, 2.0, 1.8), P(-2.2, 1.9, 1.4), P(-3.5, 1.1, 0.2), P(-3.5, 1.1, 0.2), ease(t / (l1 ? l1.s : d)), 40);
  else { cam.position.set(-2.4, 2.1, 1.6); cam.lookAt(-3.0, 1.95, -0.9); cam.fov = 40; cam.updateProjectionMatrix(); }
  if (l1 && t > l1.s - 1.2) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => phone2d(tt - (l1.s - 1.2), 'JAMES CARTER|(YOU)', 'INCOMING · 23:02', talk(SS, tt, 'KC')); } };
SH.desk_photo = (t, d, S) => { showSet('station'); stnLights(0.45); STN.cd.drawer.position.z = 0.45;
  pose(CARTER, {t, x: -2.3, z: -0.9, ry: 0.2, armR: 1.1, hp: 0.5, worry: 0.9});
  camMove(P(-1.4, 2.2, 1.4), P(-1.6, 2.0, 1.0), P(-2.4, 0.4, 0.4), P(-2.4, 0.5, 0.4), ease(t / d), 40);
  if (t > 0.6) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - 0.6, dd, S, dd - 0.6 - 2.6, () => { o.fillStyle = '#e8d8c0'; o.fillRect(-260, -200, 520, 300); o.fillStyle = '#c0394b'; o.beginPath(); o.moveTo(-280, -200); o.lineTo(0, -340); o.lineTo(280, -200); o.fill(); figure2d(0, -40, 1.0, '#2fb3c0', '#7a4a2a', '#f3d3b8', true); }, '11:30 PM.|Don\'t be late.'); } };
// ================= EP3 =================
SH.emily_report = (t, d, S) => { const l1 = S.lines[1]; const cctv = l1 && t > l1.s + (l1.e - l1.s) * 0.35;
  if (!cctv) { showSet('station'); stnLights(0.5);
    const e = {P: EMILY, x: -1.2, z: -2.0, ry: face(-1.2, -2.0, -3.0, -0.4)}, c = {P: CARTER, x: -3.0, z: -0.4, ry: face(-3.0, -0.4, -1.2, -2.0)};
    actor(e, t, S, {worry: 0.6, armR: 0.9}); actor(c, t, S, {worry: l1 && t > l1.s ? 1 : 0.5});
    if (talk(S, t, 'E')) { cam.position.set(-3.0, 2.7, 1.6); cam.lookAt(-1.2, 1.95, -2.0); cam.fov = 40; cam.updateProjectionMatrix(); }
    else closeOn(c, t, -1, 4.3, 40); return; }
  showSet('restaurant'); const tt = t - (l1.s + (l1.e - l1.s) * 0.35);
  pose(CLAIRE, {t, x: -0.9, z: 1.5, ry: Math.PI / 2, sit: true, sitH: 0.55, worry: 0.3});
  pose(DAVID, {t, x: 0.9, z: 1.5, ry: -Math.PI / 2, sit: true, sitH: 0.55, armR: tt > 1.5 ? 1.2 : 0, glasses: true});
  RST.env.visible = tt > 1.5; camMove(P(4.6, 3.2, 4.6), P(4.6, 3.2, 4.6), P(0, 0.8, 1.2), P(0, 0.8, 1.2), 0, 52);
  ACTIVE.post = (q) => cctvFilter('CAM 03 · ROSA\'S DINER · 22:15', q, 0); };
SH.david_phone = (t, d, S) => { showSet('house'); houseLights(0.35); const l1 = S.lines[1]; const ans = l1 && t > l1.s - 0.6; if (!ans) ring(HOUSE.phone, t);
  pose(CARTER, {t, x: ans ? 2.8 : 0.4, z: ans ? 1.4 : 3.4, ry: ans ? face(2.8, 1.4, 3.4, 1.6) + 0.3 : face(0.4, 3.4, 3.4, 1.6), phoneR: ans, worry: 0.9, bob: true});
  if (!ans) camMove(P(5.2, 1.6, 3.2), P(4.8, 1.5, 2.8), P(3.4, 1.0, 1.6), P(3.4, 1.0, 1.6), ease(t / (l1 ? l1.s : d)), 40);
  else { cam.position.set(5.2, 2.6, -1.4); cam.lookAt(2.8, 1.95, 1.4); cam.fov = 40; cam.updateProjectionMatrix(); }
  if (ans) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => { if (tt > l1.s - 0.6 && tt < l1.s + 1.4) phone2d(tt - (l1.s - 0.6), 'PRIVATE|NUMBER', 'MILLER HOUSE · 23:40', true); }; } };
SH.reception = (t, d, S) => { showSet('station');
  const r = {P: RECEPT, x: 5.6, z: 4.9, ry: Math.PI}, c = {P: CARTER, x: 5.2, z: 2.6, ry: face(5.2, 2.6, 5.6, 4.9)};
  actor(r, t, S, {worry: 0.5}); actor(c, t, S, {worry: 0.9});
  const l0 = S.lines[0]; const f = l0 ? (t - l0.s) / (l0.e - l0.s) : 0;
  if (f > 0.42) closeOn(c, t, 1, 4.3, 40); else { cam.position.set(4.0, 2.6, 1.2); cam.lookAt(5.6, 1.95, 4.9); cam.fov = 40; cam.updateProjectionMatrix(); }
  if (f > 0.42 && f < 0.8) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - (l0.s + (l0.e - l0.s) * 0.42), dd, S, null, () => figure2d(0, -30, 1.4, '#2f6fb0', '#2a1a14', '#f0cfae', true), ''); } };
SH.storage_rec = (t, d, S) => { showSet('storage'); STO.led.material.color.set(Math.floor(t * 2) % 2 ? '#ff2a2a' : '#5a1010');
  pose(CARTER, {t, x: 0.5, z: 3.5, ry: Math.PI, hp: 0.5, worry: 0.9, armR: 0.9});
  camMove(P(2.0, 1.9, 1.4), P(1.8, 1.8, 1.6), P(0.5, 1.6, 3.4), P(0.5, 1.7, 3.4), ease(t / d), 40);
  ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => rec2d(tt, 'M. REEVES · FILE 06', talk(SS, tt, 'MR')); };
SH.rebecca_door = (t, d, S) => { showSet('storage');
  const e = {P: EMILY, x: 0, z: 6.6, ry: Math.PI}, c = {P: CARTER, x: 0.3, z: 3.4, ry: face(0.3, 3.4, 0, 6.6)};
  actor(e, t, S, {worry: 0.1}); actor(c, t, S, {worry: 1});
  const who = curSpk(S, t); if (who === 'E') { cam.position.set(1.5, 2.6, 2.7); cam.lookAt(0, 1.95, 6.6); cam.fov = 40; cam.updateProjectionMatrix(); }
  else camMove(P(-1.4, 2.4, 1.4), P(-1.2, 2.3, 1.8), P(0, 1.9, 6.6), P(0, 1.9, 6.6), ease(t / d), 44); };
SH.prison_call = (t, d, S) => { showSet('prison'); PRS.led.material.color.set(Math.floor(t * 2) % 2 ? '#ff2a2a' : '#5a1010'); const l2 = S.lines[2];
  pose(CARTER_P, {t, x: -1.8, z: -1.5, ry: -Math.PI / 2 + (l2 && t > l2.s ? Math.PI * 0.75 : 0), phoneR: true, worry: 0.9});
  if (l2 && t > l2.s - 0.3) { camMove(P(-1.4, 2.3, 0.6), P(-0.6, 2.6, -3.0), P(-1.0, 2.2, -3.2), P(0, 2.62, -5.86), ease((t - l2.s + 0.3) / 2.4), lerp(44, 22, ease((t - l2.s + 0.3) / 2.4)));
    if (t > l2.s + 2.2) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - l2.s - 2.2, dd, S, null, () => { o.fillStyle = '#8a96a6'; o.fillRect(-330, -370, 660, 260); o.fillStyle = '#5a6070'; for (let x = -320; x < 330; x += 40) o.fillRect(x, -370, 8, 260); figure2d(0, -40, 1.25, '#556b2f', '#4a3020', '#e8c09a'); }, ''); } }
  else camMove(P(0.8, 2.2, 1.6), P(0.4, 2.1, 1.0), P(-1.8, 2.0, -1.5), P(-1.8, 2.0, -1.5), ease(t / d), 42);
  if (S.lines[1] && talk(S, t, 'K')) { ACTIVE.post = () => { o.save(); o.font = `700 ${LAND ? 36 : 42}px "DejaVu Sans Mono"`; o.fillStyle = '#ffd23f'; o.textAlign = 'center'; o.fillText('3 MONTHS LATER', W / 2, LAND ? H * 0.12 : 230); o.restore(); }; } };
window.setBlood = () => {};

window.DBG = () => JSON.stringify({cam: cam.position.toArray().map(v => +v.toFixed(2)), fov: cam.fov, aspect: cam.aspect, dav: DAVID.g.position.toArray().map(v => +v.toFixed(2)), sc: DAVID.g.scale.toArray(), car: CARTER.g.position.toArray().map(v => +v.toFixed(2)), csc: CARTER.g.scale.toArray()});
