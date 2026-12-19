
// ================= LONG VIDEO shots (landscape-first, new angles) =================
UPS.lights = []; UPS.traverse(c => { if (c.isLight) UPS.lights.push([c, c.intensity]); });
CEXT.lights = []; CEXT.traverse(c => { if (c.isLight && !CEXT.winL.includes(c) && c !== CEXT.head) CEXT.lights.push([c, c.intensity, c.color.clone()]); });
function upsLights(k) { UPS.lights.forEach(([l, i]) => l.intensity = i * k); }
function extMorning(on) { CEXT.lights.forEach(([l, i, c]) => { l.intensity = on ? i * 1.25 : i; l.color.copy(on ? new THREE.Color('#ffd6c8') : c); }); }
let BG_OVR = null;
function cardText(S, t, kind) {
  ACTIVE.draw2d = (tt, dd, SS) => {
    const a = Math.min(1, ease(tt / 0.5), (dd - tt) / 0.4); if (a <= 0) return;
    dim(0.5 * a); const p = SS.card.split('|'); const u = LAND ? 1 : 0.8, cy = LAND ? H * 0.44 : 860;
    o.save(); o.globalAlpha = a; o.textAlign = 'center'; o.lineJoin = 'round';
    if (kind === 'chap') {
      o.font = `700 ${46 * u}px Poppins`; o.fillStyle = '#7fd8ff'; o.fillText(p[0], W / 2, cy - 70 * u);
      o.fillRect(W / 2 - 90 * u, cy - 40 * u, 180 * u, 5 * u);
      o.font = `800 ${104 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(120,200,255,0.7)'; o.shadowBlur = 40; o.fillText(p[1], W / 2, cy + 70 * u);
    } else {
      o.font = `600 ${44 * u}px Poppins`; o.fillStyle = 'rgba(230,240,255,0.9)'; o.fillText('SOMEONE WAS THERE  PRESENTS', W / 2, cy - 150 * u);
      o.font = `800 ${128 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(80,190,255,0.8)'; o.shadowBlur = 50;
      o.fillText(p[0], W / 2, cy); o.fillStyle = '#ffd23f'; o.fillText(p[1], W / 2, cy + 140 * u);
    }
    o.restore(); };
}
const CHAPV = {
  ext: t => { showSet('ext'); SNOW.set(t + 60, 0.5, 1.3); cabinLights(true); return [P(-14, 5, 12), P(-10, 4.4, 9), P(0, 3, -14), P(0, 3, -14)]; },
  living: t => { showSet('living'); livLights(0.9); return [P(-4.6, 3.4, 4.2), P(-3.8, 3.2, 3.6), P(0, 1.2, -3), P(0, 1.2, -3)]; },
  dining: t => { showSet('dining'); DIN.env.visible = true; return [P(4.4, 3.2, 3.6), P(3.8, 3.0, 3.0), P(-1, 1.1, 0), P(-1, 1.1, 0)]; },
  study: t => { showSet('study'); STU.mon.visible = true; STU.scr.visible = true; return [P(-3.4, 3.0, 3.4), P(-2.8, 2.8, 2.8), P(0.6, 1.0, -2.4), P(0.6, 1.0, -2.4)]; },
  upstairs: t => { showSet('upstairs'); upsLights(1); return [P(0.8, 2.6, 5.5), P(0.6, 2.4, 3.5), P(0, 1.4, -10), P(0, 1.4, -10)]; },
  office: t => { showSet('office'); ACTIVE.filter = 'sepia(0.7) saturate(1.3)'; return [P(3.0, 2.8, 2.6), P(2.4, 2.6, 2.0), P(0, 1.0, -1.8), P(0, 1.0, -1.8)]; },
};
for (const k in CHAPV) SH['Lchap_' + k] = (t, d, S) => { const [a, b, c, e] = CHAPV[k](t); camMove(a, b, c, e, ease(t / d), 46); cardText(S, t, 'chap'); };
SH.Ltitle = (t, d, S) => { showSet('ext'); SNOW.set(t + 80, 1.4, 2.0); cabinLights(true); pose(FIGURE, {t, x: -2.6, z: -10.2, y: 5.2, ry: 0, sc: 0.5});
  camMove(P(0, 3, 16), P(0, 3.4, 10), P(0, 3.6, -14), P(0, 3.8, -14), ease(t / d), 44); cardText(S, t, 'title'); };

// cold open / prison
SH.L_cold = (t, d) => { showSet('cell'); pose(ETHAN_P, {t, x: -1.5, z: -1.6, ry: 0.1, sit: true, sitH: 0.62, armR: 0.9, hp: 0.5, worry: 0.8, blinks: [2.5, 7]});
  camMove(P(1.6, 2.1, 1.8), P(0.9, 1.9, 1.0), P(-1.5, 1.4, -1.6), P(-1.5, 1.6, -1.6), ease(t / d), 44); };
// 1
SH.L_road = (t, d, S) => { showSet('ext'); SNOW.set(t + 10, 0.4, 1.2); cabinLights(true); CEXT.head.intensity = 45;
  const k = Math.min(1, t / (d * 0.95)); CEXT.car.position.set(5.5, 0, lerp(26, -2, ease(k))); CEXT.car.rotation.y = Math.PI; CEXT.head.position.set(5.5, 0.8, CEXT.car.position.z - 2.2); CEXT.head.target.position.set(5.0, 0, CEXT.car.position.z - 14);
  const cz = CEXT.car.position.z; cam.position.set(2.0, 2.2, cz + 6.5); cam.lookAt(5.2, 1.0, cz - 3); cam.fov = 48; cam.updateProjectionMatrix(); };
SH.L_letter2 = (t, d, S) => { showSet('ext'); SNOW.set(t + 30, 0.3, 1.1); cabinLights(true); CEXT.car.position.set(5.5, 0, -2); CEXT.car.rotation.y = 0.15; CEXT.head.intensity = 0;
  pose(ETHAN, {t, x: 4.0, z: 0.6, ry: 0.4, phoneR: false, armR: 1.4, hp: 0.4, worry: 0.3});
  camMove(P(2.2, 2.6, 3.4), P(2.6, 2.5, 3.0), P(4.0, 2.0, 0.6), P(4.0, 2.0, 0.6), ease(t / d), 42);
  const l1 = S.lines[1]; if (l1 && t > l1.s - 0.4) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => note2d(tt - (l1.s - 0.4), 'There are things|we should have talked|about years ago.|It\'s time we|stopped pretending.|— V.'); } };
SH.L_porch = (t, d, S) => { showSet('ext'); SNOW.set(t + 50, 0.3, 1.1); cabinLights(true); CEXT.car.position.set(5.5, 0, -2); CEXT.car.rotation.y = 0.15; CEXT.head.intensity = 0;
  const v = {P: VICTOR, x: 0.4, z: -9.0, ry: face(0.4, -9.0, 1.2, -6.8)}, c = {P: ETHAN, x: 1.2, z: -6.8, ry: face(1.2, -6.8, 0.4, -9.0)};
  const smile = S.lines[2] && t > S.lines[2].s - 0.3; actor(v, t, S, {smile: !smile || true, worry: smile ? 0.4 : 0}); actor(c, t, S, {worry: 0.1});
  if (smile) { cam.position.set(1.6, 2.6, -6.9); cam.lookAt(0.4, 2.15, -9.0); cam.fov = lerp(40, 30, ease((t - S.lines[2].s) / 2)); cam.updateProjectionMatrix(); }
  else conv2(S, t, d, c, v, [P(5, 2.4, -2), P(4.5, 2.4, -3), P(0.8, 2, -8), P(0.8, 2, -8), 42]); };
// 2
SH.L_guests2 = (t, d, S) => { showSet('living'); livLights(1);
  const spots = [[DANIEL, -4.3, -0.9, true, 0.55], [SARAH, -4.3, 0.3, true, 0.55], [LAURA, 2.2, -1.8, true, 0.75], [MICHAEL, 3.3, 0.6, false], [OLIVIA, -0.2, -3.3, false]];
  spots.forEach(([p, x, z, sit, sh_], i) => pose(p, {t, x, z, ry: face(x, z, 0, 1.5), sit, sitH: sh_, bob: true, blinks: [1 + i, 4 + i], worry: 0.4}));
  pose(VICTOR, {t, x: -1.0, z: 0.4, ry: face(-1.0, 0.4, 0, 3), bob: true}); pose(ETHAN, {t, x: 0.4, z: 2.6, ry: Math.PI, bob: true});
  const l = S.lines[1], who = ['Daniel', 'Sarah', 'Laura', 'Michael', 'Olivia']; let k = -1; if (l) who.forEach((n, i) => { if (t >= l.s + (l.e - l.s) * l.text.indexOf(n) / l.text.length - 0.1) k = i; });
  if (l && t > l.e + 0.2) k = -1;
  const tgt = k >= 0 ? spots[k] : null;
  if (!tgt) camMove(P(-3.2, 2.0, 4.0), P(2.6, 2.2, 4.0), P(-1.2, 1.4, -1), P(0.6, 1.4, -1), ease(t / d), 50);
  else { const [p, x, z, sit, sh_] = tgt; const y = sit ? sh_ + 1.4 : 2.25; const ry = face(x, z, 0, 1.5) + 0.35; cam.position.set(x + Math.sin(ry) * 3.4, y + 0.3, z + Math.cos(ry) * 3.4); cam.lookAt(x, y - 0.05, z); cam.fov = 42; cam.updateProjectionMatrix(); }
  ACTIVE.post = () => { if (k >= 0) labels(S, t, [[1, 'Daniel', 'DANIEL BROOKS · LAWYER'], [1, 'Sarah', 'SARAH MITCHELL · DOCTOR'], [1, 'Laura', 'LAURA BENNETT · JOURNALIST'], [1, 'Michael', 'MICHAEL REED · EX-SOLDIER'], [1, 'Olivia', 'OLIVIA HALE · HIS WIFE']]); }; };
// 3
SH.L_dinner2 = (t, d, S) => { showSet('dining'); const l1 = S.lines[1]; DIN.env.visible = l1 ? t > l1.s + 1.2 : false;
  dinnerSeats(t, S); const glass = S.lines[0] && t < S.lines[0].e + 0.8;
  pose(VICTOR, {t, x: -3.0, z: 0, ry: Math.PI / 2, bob: true, talk: talk(S, t, 'V'), armR: glass ? 2.4 : 0, blinks: [2, 6]});
  const who = curSpk(S, t);
  if (who === 'V') { cam.position.set(1.0, 2.75, 0.15); cam.lookAt(-3.0, 2.1, 0); cam.fov = 34; cam.updateProjectionMatrix(); }
  else if (who === 'D') { cam.position.set(1.8, 2.7, -0.3); cam.lookAt(0, 1.95, 1.05); cam.fov = 40; cam.updateProjectionMatrix(); }
  else if (who === 'C') { cam.position.set(-0.2, 2.7, -0.3); cam.lookAt(-1.4, 1.95, 1.05); cam.fov = 44; cam.updateProjectionMatrix(); }
  else camMove(P(-1.6, 3.5, -3.4), P(1.6, 3.5, -3.4), P(-1.2, 1.0, 0.3), P(0.6, 1.0, 0.3), ease(t / d), 50); };
SH.L_olivia_go = (t, d, S) => { showSet('dining'); DIN.env.visible = true;
  const l0 = S.lines[0]; const walk = l0 ? Math.min(1, Math.max(0, (t - l0.e) / 3.0)) : 0;
  dinnerSeats(t, S, {skip: [OLIVIA]});
  pose(OLIVIA, {t: t * 1.1, x: lerp(1.4, 4.6, walk), z: lerp(-1.05, 2.6, walk), ry: walk > 0 ? face(1.4, -1.05, 4.6, 2.6) : 0, sit: walk === 0 && (!l0 || t < l0.s - 0.4), walk: walk > 0 && walk < 1 ? 1 : 0, talk: talk(S, t, 'O'), worry: 0.8, vis: walk < 1});
  pose(VICTOR, {t, x: -3.0, z: 0, ry: Math.PI / 2 + walk * 0.4, bob: true, talk: talk(S, t, 'V')});
  const l2 = S.lines[2];
  if (l2 && t > l2.s - 0.4) { cam.position.set(4.6, 2.5, 3.2); cam.lookAt(-3.0, 2.15, 0); cam.fov = lerp(26, 20, ease((t - l2.s) / 3)); cam.updateProjectionMatrix(); }
  else { cam.position.set(4.4, 2.3, -3.6); cam.lookAt(lerp(1.4, 3.8, walk), 1.9, lerp(-1, 1.8, walk)); cam.fov = 46; cam.updateProjectionMatrix(); } };
// 4
SH.L_storm2 = (t, d) => { showSet('ext'); SNOW.set(t + 90, 2.0, 2.6); cabinLights(true); CEXT.car.position.set(5.5, 0, -2); CEXT.car.rotation.y = 0.15;
  camMove(P(8.5, 1.0, 3.5), P(7.5, 1.3, 2.5), P(4, 1.4, -4), P(0, 2.6, -14), ease(t / d), 50); };
SH.L_michael_win = (t, d, S) => { showSet('living'); livLights(0.8);
  const m = {P: MICHAEL, x: -5.1, z: -2.6, ry: -Math.PI / 2}, c = {P: ETHAN, x: -3.0, z: -1.0, ry: face(-3.0, -1.0, -5.1, -2.6)};
  const turn = S.lines[0] && t > S.lines[0].s - 0.3; m.ry = turn ? face(-5.1, -2.6, -3.0, -1.0) : -Math.PI / 2;
  actor(m, t, S, {worry: 0.3}); actor(c, t, S, {worry: 0.5});
  if (talk(S, t, 'MI')) { cam.position.set(-2.6, 2.6, -3.6); cam.lookAt(-5.1, 2.3, -2.6); cam.fov = 40; cam.updateProjectionMatrix(); }
  else camMove(P(-2.4, 2.6, -4.4), P(-2.6, 2.5, -4.0), P(-4.8, 2.0, -2.2), P(-4.8, 2.0, -2.2), ease(t / d), 46); };
SH.L_midnight = (t, d, S) => { showSet('upstairs'); const l1 = S.lines[1], l2 = S.lines[2], l3 = S.lines[3];
  const dark = l2 && t > l2.s + (l2.e - l2.s) * 0.7; const flick = l2 && t > l2.s && !dark;
  upsLights(dark ? 0.04 : flick ? (Math.sin(t * 37) > 0.2 ? 1 : 0.15) : 1);
  const w = l1 ? Math.min(1, t / l1.s) : 0; pose(ETHAN, {t: t * 1.1, x: 0.6, z: lerp(5, 3.4, w), ry: Math.PI, walk: w < 1 ? 1 : 0, worry: l1 && t > l1.s ? 0.8 : 0.2, hy: l1 && t > l1.s ? 0.3 : 0});
  if (l3 && t > l3.s) { const k = Math.min(1, (t - l3.s) / 1.4); pose(FIGURE, {t: t * 1.6, x: lerp(-1.6, 1.6, k), z: -5.2, ry: Math.PI / 2, walk: 1, vis: k < 1}); glowW.position.set(0, 2, -4); glowW.intensity = 3; }
  if (dark) { cam.position.set(0.3, 2.3, 4.6); cam.lookAt(0, 1.6, -5); cam.fov = 44; cam.updateProjectionMatrix(); }
  else camMove(P(-0.8, 2.9, 8.6), P(-0.4, 2.8, 7.6), P(0.6, 1.8, 2), P(0.4, 1.8, 0), ease(t / d), 44); };
// 5
SH.L_gather = (t, d, S) => { showSet('living'); const on = Math.min(1, t / 0.8); livLights(0.2 + 0.8 * on);
  [[DANIEL, -2.2, -1.2], [SARAH, -1.0, -1.8], [LAURA, 0.2, -1.6], [MICHAEL, 1.6, -0.8], [OLIVIA, -2.8, 0.2]].forEach(([p, x, z], i) => pose(p, {t, x, z, ry: face(x, z, 0, 2), bob: true, worry: 0.7, blinks: [1 + i, 4 + i]}));
  const l2 = S.lines[2]; const point = l2 && t > l2.s + 1.0;
  pose(MICHAEL, {t, x: 1.6, z: -0.8, ry: point ? -Math.PI / 2 - 0.6 : face(1.6, -0.8, 0, 2), armR: point ? 1.4 : 0, worry: 0.7});
  pose(ETHAN, {t: t * 1.1, x: lerp(4.6, 2.4, Math.min(1, t / 3)), z: lerp(1.0, 2.0, Math.min(1, t / 3)), ry: face(4.6, 1.0, -0.5, -1), walk: t < 3 ? 1 : 0, talk: talk(S, t, 'C'), worry: 0.6});
  if (point) camMove(P(3.6, 2.6, 2.6), P(3.4, 2.5, 2.2), P(1.2, 1.8, -0.8), P(-2, 1.6, -3), ease((t - l2.s - 1.0) / 2.5), 44);
  else camMove(P(-3.4, 2.7, 4.0), P(-2.8, 2.6, 3.6), P(0.4, 1.8, -1), P(0.6, 1.8, -1), ease(t / d), 50); };
SH.L_body3 = (t, d, S) => { showSet('study'); STU.mon.visible = true; STU.scr.visible = true; DIN.env.visible = false;
  pose(VICTOR, {t, x: 1.6, z: -0.6, ry: Math.PI / 2 + 0.3, lying: true, floorLie: true, closed: true});
  const l1 = S.lines[1]; const kneel = l1 && t > l1.s - 0.3;
  pose(SARAH, {t, x: kneel ? 2.4 : 0.0, z: kneel ? 0.1 : 2.4, ry: face(2.4, 0.1, 1.6, -0.6), hp: kneel ? 0.6 : 0.2, worry: 0.8, sc: kneel ? 0.82 : 1});
  [[ETHAN, -0.6, 1.2], [DANIEL, -2.0, 2.6], [LAURA, -1.0, 3.0], [MICHAEL, -2.9, 3.2], [OLIVIA, -2.4, 1.6]].forEach(([p, x, z], i) => pose(p, {t, x, z, ry: face(x, z, 1.6, -0.6), worry: 0.9, bob: true, blinks: [1 + i, 3 + i]}));
  if (kneel) camMove(P(0.2, 1.4, -0.9), P(0.0, 1.5, -1.0), P(2.3, 1.6, 0.1), P(2.3, 1.7, 0.1), ease((t - l1.s) / 3), 40);
  else camMove(P(3.6, 0.9, -2.4), P(3.3, 1.2, -2.0), P(1.4, 0.4, -0.5), P(0, 1.6, 1.8), ease(t / d), 46); };
SH.L_react = (t, d, S) => { showSet('study'); STU.mon.visible = true; STU.scr.visible = true;
  pose(VICTOR, {t, x: 1.6, z: -0.6, ry: Math.PI / 2 + 0.3, lying: true, floorLie: true, closed: true});
  const l0 = S.lines[0], l1 = S.lines[1]; const f = l0 ? Math.min(1, Math.max(0, (t - l0.s) / (l0.e - l0.s))) : 0;
  const G = [[OLIVIA, -2.4, 1.6, 'O'], [DANIEL, -2.0, 2.6 + f * 0.6, 'D'], [LAURA, -1.0, 3.0, 'L'], [MICHAEL, -2.9, 3.2, 'M']];
  G.forEach(([p, x, z], i) => pose(p, {t, x, z, ry: face(x, z, 1.6, -0.6), worry: 1, bob: true, armR: p === LAURA && f > 0.45 ? 2.3 : 0, armL: p === LAURA && f > 0.45 ? 2.3 : 0}));
  pose(ETHAN, {t, x: -0.6, z: 1.2, ry: l1 && t > l1.s ? face(-0.6, 1.2, 0, -2.6) : face(-0.6, 1.2, 1.6, -0.6), worry: 0.8});
  if (l1 && t > l1.s - 0.2) camMove(P(0.8, 2.3, -0.6), P(0.4, 2.1, -1.0), P(-0.2, 1.1, -2.6), P(-0.6, 1.1, -2.6), ease((t - l1.s) / 2.5), 42);
  else { const i = Math.min(3, Math.floor(f * 4)); const [p, x, z] = G[i]; const ry = face(x, z, 1.6, -0.6); cam.position.set(x + Math.sin(ry) * 3.2, 2.45, z + Math.cos(ry) * 3.2); cam.lookAt(x, 2.1, z); cam.fov = 40; cam.updateProjectionMatrix(); } };
SH.L_rules = (t, d, S) => { showSet('study'); STU.mon.visible = true; STU.scr.visible = true;
  pose(VICTOR, {t, x: 1.6, z: -0.6, ry: Math.PI / 2 + 0.3, lying: true, floorLie: true, closed: true});
  const e = {P: ETHAN, x: -0.6, z: 1.2, ry: talk(S, t, 'C') ? face(-0.6, 1.2, 0.9, 3.4) : face(-0.6, 1.2, -2.2, 2.8)}; pose(ETHAN, {t, x: e.x, z: e.z, ry: e.ry, talk: talk(S, t, 'C'), worry: 0.5, bob: true, armR: talk(S, t, 'C') ? 0.8 : 0});
  [[OLIVIA, -2.4, 1.9], [DANIEL, -2.0, 3.0], [LAURA, -1.0, 3.0], [MICHAEL, -2.9, 3.2], [SARAH, -1.6, 2.4]].forEach(([p, x, z], i) => pose(p, {t, x, z, ry: face(x, z, -0.6, 1.2), worry: 0.8, bob: true, blinks: [1 + i, 3 + i]}));
  const l1 = S.lines[1], l2 = S.lines[2];
  if (talk(S, t, 'C')) { cam.position.set(0.5, 2.5, 3.7); cam.lookAt(-0.6, 2.15, 1.2); cam.fov = 40; cam.updateProjectionMatrix(); }
  else if (l2 && t > l2.s - 0.2) camMove(P(1.6, 2.6, -1.2), P(1.2, 2.5, -1.4), P(-1.6, 2.1, 2.6), P(-1.6, 2.1, 2.6), ease((t - l2.s) / 3), 44);
  else camMove(P(0.6, 2.2, -1.0), P(0.9, 2.2, -1.6), P(2.4, 2.0, -4.3), P(2.4, 2.0, -4.3), ease((t - (l1 ? l1.s : 0)) / 3), 40); };
// 6
SH.L_alibis = (t, d, S) => { showSet('living'); livLights(1); sixLiving(t, S);
  pose(ETHAN, {t, x: -3.6, z: 1.4, ry: face(-3.6, 1.4, -0.4, -2.2), bob: true, worry: 0.5});
  const l1 = S.lines[1], l2 = S.lines[2];
  if (l1 && t > l1.s - 0.2 && (!l2 || t < l2.s - 0.2)) closeOn({P: ETHAN, x: -3.6, z: 1.4, ry: face(-3.6, 1.4, -0.4, -2.2)}, t, -1, 3.0, 40);
  else camMove(P(3.6, 1.6, 2.6), P(3.0, 1.8, 2.2), P(-0.6, 1.9, -2.2), P(-1.4, 1.9, -2.2), ease(t / d), 48);
  ACTIVE.post = () => { if (!l1 || t < l1.s - 0.2) labels(S, t, [[0, 'Daniel', 'DANIEL · KITCHEN'], [0, 'Sarah', 'SARAH · UPSTAIRS'], [0, 'Laura', 'LAURA · BATHROOM'], [0, 'Michael', 'MICHAEL · GENERATOR'], [0, 'Olivia', 'OLIVIA · BEDROOM']]); }; };
SH.L_int_daniel = (t, d, S) => { showSet('dining'); DIN.env.visible = false;
  const dn = {P: DANIEL, x: 2.0, z: -3.4, ry: face(2.0, -3.4, -0.6, -1.6)}, c = {P: ETHAN, x: -0.6, z: -1.6, ry: face(-0.6, -1.6, 2.0, -3.4)};
  actor(dn, t, S, {worry: 0.4}); actor(c, t, S, {worry: 0.3});
  conv2(S, t, d, c, dn, [P(-3.4, 2.6, 2.4), P(-3.0, 2.5, 2.0), P(0.8, 1.8, -2.6), P(0.8, 1.8, -2.6), 44]); };
SH.L_int_sarah = (t, d, S) => { showSet('study'); STU.mon.visible = true; STU.scr.visible = true;
  const s = {P: SARAH, x: -3.4, z: 0.8, ry: face(-3.4, 0.8, -1.0, 2.2)}, c = {P: ETHAN, x: -1.0, z: 2.2, ry: face(-1.0, 2.2, -3.4, 0.8)};
  actor(s, t, S, {worry: 0.8}); actor(c, t, S, {worry: 0.3});
  conv2(S, t, d, c, s, [P(1.6, 2.6, 3.4), P(1.2, 2.5, 3.0), P(-2.2, 1.8, 1.4), P(-2.2, 1.8, 1.4), 44]); };
SH.L_int_laura = (t, d, S) => { showSet('upstairs'); upsLights(1);
  const l = {P: LAURA, x: 0.2, z: -4.4, ry: face(0.2, -4.4, -0.3, -1.6)}, c = {P: ETHAN, x: -0.3, z: -1.6, ry: face(-0.3, -1.6, 0.2, -4.4)};
  actor(l, t, S, {worry: 1}); actor(c, t, S, {worry: 0.4});
  const who = curSpk(S, t);
  if (who === 'L') { cam.position.set(0.9, 2.55, -1.9); cam.lookAt(0.2, 2.15, -4.4); cam.fov = 40; cam.updateProjectionMatrix(); }
  else if (who === 'C') { cam.position.set(-0.9, 2.55, -4.1); cam.lookAt(-0.3, 2.15, -1.6); cam.fov = 40; cam.updateProjectionMatrix(); }
  else camMove(P(0.9, 2.8, 2.4), P(0.7, 2.7, 1.8), P(0, 1.9, -3), P(0, 1.9, -3), ease(t / d), 44); };
SH.L_int_michael = (t, d, S) => { showSet('ext'); SNOW.set(t + 120, 0.6, 1.3); cabinLights(true); CEXT.car.position.set(5.5, 0, -2); CEXT.car.rotation.y = 0.15;
  const m = {P: MICHAEL, x: -3.2, z: -8.3, ry: face(-3.2, -8.3, -1.0, -6.6)}, c = {P: ETHAN, x: -1.0, z: -6.6, ry: face(-1.0, -6.6, -3.2, -8.3)};
  actor(m, t, S, {worry: 0.2}); actor(c, t, S, {worry: 0.4});
  conv2(S, t, d, c, m, [P(2.6, 2.4, -2.4), P(2.2, 2.4, -3.0), P(-2.2, 2.0, -7.4), P(-2.2, 2.0, -7.4), 44]); };
SH.L_int_olivia = (t, d, S) => { showSet('living'); livLights(0.75); LIV.fire.intensity = 18 + Math.sin(t * 13) * 3;
  const ol = {P: OLIVIA, x: -4.5, z: -0.4, ry: Math.PI / 2, sit: true, sitH: 0.55}, c = {P: ETHAN, x: -2.2, z: 0.4, ry: face(-2.2, 0.4, -4.5, -0.4)};
  actor(ol, t, S, {worry: 0.9}); actor(c, t, S, {worry: 0.5});
  const l3 = S.lines[3]; if (l3 && t > l3.s - 0.2) { camMove(P(-0.6, 2.2, 2.6), P(-0.8, 2.3, 2.0), P(-3.4, 1.7, -0.1), P(-3.4, 1.8, -0.1), ease((t - l3.s) / 3), 46); return; }
  conv2(S, t, d, c, ol, [P(0.2, 2.6, 2.6), P(-0.2, 2.5, 2.2), P(-3.4, 1.6, 0), P(-3.4, 1.6, 0), 44]); };
// 7
SH.L_rec3 = (t, d, S) => { showSet('study'); STU.mon.visible = true; STU.scr.visible = true; STU.led.material.color.set(Math.floor(t * 2) % 2 ? '#ff2a2a' : '#5a1010');
  pose(ETHAN, {t, x: -0.1, z: -1.5, ry: Math.PI + 0.5, armR: 1.1, worry: 0.6, hp: 0.4});
  camMove(P(2.0, 1.5, -2.0), P(1.7, 1.45, -2.2), P(0.7, 1.15, -2.35), P(0.7, 1.15, -2.35), ease(t / d), 36);
  const l1 = S.lines[1]; if (l1 && t > l1.s - 0.6) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd, SS) => rec2d(tt, 'RECORDER · FILE 01 · 00:00:21', talk(SS, tt, 'VR')); } };
SH.L_identity = (t, d, S) => { showSet('living'); livLights(0.95);
  const l1 = S.lines[1]; const step = l1 ? ease((t - l1.s + 0.6) / 0.8) : 0;
  sixLiving(t, S, {3: {z: lerp(-2.4, -1.4, step)}});
  const e = {P: ETHAN, x: 0.2, z: 1.6, ry: face(0.2, 1.6, -0.4, -2.2)}; pose(ETHAN, {t, x: e.x, z: e.z, ry: e.ry, talk: talk(S, t, 'C'), worry: 0.5, bob: true});
  const who = curSpk(S, t);
  if (who === 'MI') { cam.position.set(0.0, 2.55, 0.6); cam.lookAt(0.7, 2.2, -1.4); cam.fov = 40; cam.updateProjectionMatrix(); }
  else if (who === 'C') closeOn(e, t, -1, 3.0, 40);
  else camMove(P(3.4, 2.6, 3.0), P(3.0, 2.5, 2.6), P(-0.4, 1.9, -1.6), P(-0.4, 1.9, -1.6), ease(t / d), 48); };
// 8
SH.L_bag = (t, d, S) => { showSet('living'); livLights(0.9);
  pose(ETHAN, {t, x: 3.3, z: 0.6, ry: face(3.3, 0.6, 4.0, 2.4), armR: 1.2, worry: 0.6, hp: 0.4});
  g_bag();
  camMove(P(1.6, 2.4, 2.8), P(1.8, 2.3, 2.4), P(3.6, 1.4, 1.4), P(3.6, 1.6, 1.4), ease(t / d), 42);
  if (t > 1.4) { const l2 = S.lines[2]; ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - 1.4, dd, S, l2 ? l2.s - 1.4 - 0.2 : null, () => { const xs = [-280, -168, -56, 56, 168, 280]; const F = [['#8a1f2b', '#c4c4c4'], ['#55606f', '#1a1414'], ['#1fa3a0', '#1a1418', '#f3d0b0', true], ['#e8a33d', '#f0c860', '#f6d6bb', true], ['#556b2f', '#2a2018', '#c98e66'], ['#f2f2f2', '#8a5a2b', '#f6d6bb', true]];
      F.forEach((f, i) => figure2d(xs[i], -30, 0.62, ...f)); o.fillStyle = '#9a7a5a'; o.fillRect(-330, -370, 660, 110); o.fillStyle = '#6a4a3a'; o.fillRect(-200, -300, 400, 40); }, 'BLACKWOOD|TEN YEARS AGO'); } };
let BAG = null; function g_bag() { if (!BAG) { BAG = new THREE.Group(); BAG.add(sh(at(box(0.9, 0.5, 0.45, M('#556b2f')), 0, 0.25, 0))); BAG.add(at(box(0.92, 0.06, 0.47, M('#3e4f22')), 0, 0.5, 0)); BAG.position.set(4.0, 0, 2.4); LIV.add(BAG); } }
SH.L_sister2 = (t, d, S) => { showSet('living'); livLights(0.75); LIV.fire.intensity = 18 + Math.sin(t * 13) * 3;
  const ol = {P: OLIVIA, x: -5.0, z: 1.4, ry: face(-5.0, 1.4, -2.8, 0.4)}, c = {P: ETHAN, x: -2.8, z: 0.4, ry: face(-2.8, 0.4, -5.0, 1.4)};
  actor(ol, t, S, {worry: 1, hp: 0.1}); actor(c, t, S, {worry: 0.7});
  const l3 = S.lines[3]; if (l3 && t > l3.s + (l3.e - l3.s) * 0.5) { const k = ease((t - l3.s - (l3.e - l3.s) * 0.5) / 2); cam.position.set(lerp(-2.6, -3.4, k), 2.45, lerp(2.6, 2.2, k)); cam.lookAt(-5.0, 2.2, 1.4); cam.fov = lerp(40, 30, k); cam.updateProjectionMatrix(); return; }
  conv2(S, t, d, c, ol, [P(-1.2, 2.6, 3.6), P(-1.4, 2.5, 3.2), P(-4, 1.8, 1), P(-4, 1.8, 1), 44]); };
// 9
SH.L_crash = (t, d, S) => { showSet('living'); livLights(0.9);
  LINE6.forEach(([p, x, z], i) => pose(p, {t, x, z, ry: face(x, z, 5.1, -2.6), hp: -0.35, worry: 0.9, bob: true}));
  pose(ETHAN, {t, x: 1.6, z: 1.2, ry: face(1.6, 1.2, 5.1, -2.6), hp: -0.35, worry: 0.9});
  pose(FIGURE, {t, x: 5.1, z: -3.0, y: 4.4, ry: -0.7, vis: t < 1.0});
  camMove(P(4.4, 3.9, -1.4), P(4.2, 3.8, -1.0), P(0, 1.8, -1), P(0.3, 1.8, -0.5), ease(t / d), 52); };
SH.L_storage2 = (t, d, S) => { showSet('upstairs'); upsLights(1); UPS.bL.intensity = 22 + Math.sin(t * 7) * 2;
  pose(ETHAN, {t, x: 0.3, z: -9.8, ry: Math.PI, armR: t > 2 ? 1.2 : 0, worry: 0.6, hp: 0.3});
  [[DANIEL, -1.4, -7.4], [SARAH, -0.4, -7.0], [LAURA, 0.9, -7.2], [MICHAEL, 1.9, -7.6], [OLIVIA, -1.9, -8.4]].forEach(([p, x, z], i) => pose(p, {t, x, z, ry: face(x, z, 0.3, -9.8), bob: true, worry: 0.7, blinks: [1 + i, 4 + i]}));
  camMove(P(-2.4, 2.9, -11.4), P(-2.0, 2.8, -11.2), P(0.3, 1.6, -8.4), P(0.3, 1.8, -8.4), ease(t / d), 52);
  const l3 = S.lines[3]; if (t > 1.0) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => doc2d(tt - 1.0, l3 ? (tt - (l3.s + (l3.e - l3.s) * 0.85)) / 0.4 : 0); } };
// 10
SH.L_memory2 = (t, d, S) => { showSet('office'); ACTIVE.filter = 'sepia(0.7) saturate(1.3) contrast(1.05)';
  const l2 = S.lines[2], l3 = S.lines[3];
  pose(ETHAN_Y, {t, x: 0, z: -2.7, ry: 0, sit: true, sitH: 0.55, armR: l3 && t > l3.s ? 0.9 : l2 && t > l2.s + 1 ? 0.7 : 0.4, worry: 0.3, hp: 0.35});
  if (l2 && t > l2.s - 0.3 && (!l3 || t < l3.s)) camMove(P(1.2, 2.0, -0.2), P(1.0, 1.9, -0.5), P(0.3, 1.1, -1.5), P(0.3, 1.1, -1.5), ease((t - l2.s) / 3), 40);
  else camMove(P(-2.6, 2.6, 1.4), P(-2.2, 2.5, 0.8), P(0, 1.8, -2.4), P(0.2, 1.4, -1.8), ease(t / d), 44);
  ACTIVE.post = (tt) => { o.save(); o.font = `700 ${LAND ? 40 : 46}px Poppins`; o.fillStyle = 'rgba(255,240,210,0.9)'; o.textAlign = 'left'; o.fillText('TEN YEARS AGO', LAND ? 70 : 60, LAND ? 90 : 230); o.restore(); if (l3) stamp2d(tt - l3.s - 0.4); }; };
SH.L_video2 = (t, d, S) => { showSet('study'); STU.mon.visible = false; STU.scr.visible = false;
  pose(VICTOR, {t, x: 0, z: -3.4, ry: 0, sit: true, sitH: 0.55, talk: talk(S, t, 'VR'), worry: 0.3, blinks: [2, 5.5, 9, 14]});
  const k = ease(t / d); cam.position.set(0, 2.25, lerp(-0.2, -0.9, k)); cam.lookAt(0, 1.85, -3.4); cam.fov = 40; cam.updateProjectionMatrix(); ACTIVE.filter = 'saturate(0.8) contrast(1.1)';
  ACTIVE.post = (tt) => videoFrame(tt); };
SH.L_suspect2 = (t, d, S) => { showSet('study'); STU.mon.visible = true; STU.scr.visible = true; STU.scr.material.color.set('#1a2030');
  const e = {P: ETHAN, x: -0.4, z: -1.6, ry: Math.PI}; const turned = S.lines[0] && t > S.lines[0].s + 1.2; e.ry = turned ? 0 : Math.PI;
  pose(ETHAN, {t, x: e.x, z: e.z, ry: e.ry, worry: 0.9, bob: true});
  const G = [[DANIEL, -1.6, 1.2, 'D'], [MICHAEL, -0.2, 1.6, 'MI'], [LAURA, 1.2, 1.2, 'L'], [SARAH, -2.4, 2.2], [OLIVIA, 2.0, 2.2]];
  G.forEach(([p, x, z, k], i) => pose(p, {t, x, z, ry: face(x, z, -0.4, -1.6), bob: true, worry: 0.2, talk: k ? talk(S, t, k) : false, blinks: [1 + i, 4 + i]}));
  const who = curSpk(S, t); const g = G.find(x => x[3] === who);
  if (g) { const [p, x, z] = g; const ry = face(x, z, -0.4, -1.6); cam.position.set(x + Math.sin(ry) * 2.3 + Math.cos(ry) * 1.6, 2.45, z + Math.cos(ry) * 2.3 - Math.sin(ry) * 1.6); cam.lookAt(x, 2.1, z); cam.fov = 40; cam.updateProjectionMatrix(); }
  else camMove(P(-0.8, 2.5, -3.6), P(-0.6, 2.4, -3.2), P(-0.4, 2.0, 1.2), P(-0.4, 2.0, 1.4), ease(t / d), 50); };
// 11
SH.L_reveal = (t, d, S) => { showSet('living'); livLights(0.9);
  const l1 = S.lines[1], l2 = S.lines[2]; const step = l2 ? ease((t - l2.s + 0.8) / 0.8) : 0;
  LINE6.forEach(([p, x, z], i) => { const isS = p === SARAH; pose(p, {t, x, z: isS ? lerp(z, -1.0, step) : z, ry: face(x, z, 0.9, 2.0), bob: true, worry: 0.6, talk: talk(S, t, Object.keys(SPK).find(k => SPK[k] === p)), blinks: [1 + i, 4 + i]}); });
  pose(ETHAN, {t, x: 0.9, z: 2.0, ry: face(0.9, 2.0, -0.4, -2.2), worry: 0.9, bob: true});
  const who = curSpk(S, t);
  if (l1 && t > l1.s - 0.3 && t < l1.e + 0.5) { camMove(P(-0.4, 2.4, 0.6), P(-0.4, 2.4, 0.6), P(-0.4, 2.0, -2.2), P(-0.4, 2.0, -2.2), 0, 50);
    ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - (l1.s - 0.3), dd, S, null, () => { figure2d(160, -110, 0.82, '#1fa3a0', '#1a1418', '#f3d0b0', true); figure2d(-110, -10, 0.82, '#f2f2f2', '#8a5a2b', '#f6d6bb', true); figure2d(60, 0, 0.86, '#3a5a8c', '#5a3a20', '#e8bd95'); o.strokeStyle = '#e0303a'; o.lineWidth = 6; o.beginPath(); o.arc(160, -150, 105, 0, 7); o.stroke(); }, ''); }
  else if (who === 'S') { cam.position.set(-0.6, 2.5, 1.6); cam.lookAt(-1.5, 2.15, -1.0); cam.fov = 40; cam.updateProjectionMatrix(); }
  else if (who === 'O') { cam.position.set(0.6, 2.5, 0.4); cam.lookAt(1.8, 2.15, -2.0); cam.fov = 40; cam.updateProjectionMatrix(); }
  else camMove(P(-3.0, 2.6, 3.2), P(-2.6, 2.5, 2.8), P(0.2, 1.9, -1.2), P(0.2, 1.9, -1.2), ease(t / d), 50); };
SH.L_accuse = (t, d, S) => { showSet('living'); livLights(0.8);
  const s = {P: SARAH, x: -1.2, z: 0.0, ry: face(-1.2, 0.0, 0.9, 2.0)}; const c = {P: ETHAN, x: 0.9, z: 2.0, ry: face(0.9, 2.0, -1.2, 0.0)};
  actor(s, t, S, {worry: 0.2}); actor(c, t, S, {worry: 0.9});
  const k = ease(t / d); const ry = s.ry + 0.45; cam.position.set(s.x + Math.sin(ry) * lerp(3.6, 2.8, k), 2.45, s.z + Math.cos(ry) * lerp(3.6, 2.8, k)); cam.lookAt(s.x, 2.15, s.z); cam.fov = 40; cam.updateProjectionMatrix(); };
SH.L_sleeve2 = (t, d, S) => { showSet('living'); livLights(0.8); BLOOD.visible = true; const ery = Math.PI + 0.3;
  pose(ETHAN, {t, x: -0.2, z: 1.8, ry: ery, armR: 1.6, hp: 0.5, worry: 1, bob: true});
  const k = ease(t / d); camMove(P(-1.4, 2.9, -1.2), P(-1.0, 2.7, -0.6), P(-0.75, 2.0, 1.0), P(-0.8, 2.0, 1.0), k, 40); };
SH.L_alive2 = (t, d, S) => { showSet('living'); BLOOD.visible = true; const l0 = S.lines[0], l1 = S.lines[1], l2 = S.lines[2], l3 = S.lines[3];
  const open = l0 ? ease((t - l0.s - 0.3) / 1.0) : 0; LIV.udoor.rotation.y = -open * 1.3; LIV.udoor.position.x = 4.9 - open * 0.3; LIV.udoor.position.z = -4.86 + open * 0.4;
  livLights(l3 && t > l3.e + 0.5 ? 0.05 : 0.75);
  const wk = l0 ? Math.min(1, Math.max(0, (t - l0.s - 1.0) / 2.2)) : 0; pose(VICTOR, {t: t * 1.1, x: lerp(4.9, 3.0, wk), z: lerp(-5.4, -3.0, wk), ry: face(4.9, -5.4, 0.9, 2.0), walk: wk > 0 && wk < 1 ? 1 : 0, smile: true, talk: talk(S, t, 'V'), vis: open > 0.1});
  LINE6.forEach(([p, x, z], i) => pose(p, {t, x, z, ry: face(x, z, 3.0, -3.0), bob: true, worry: p === SARAH || p === OLIVIA ? 0 : 0.8}));
  pose(ETHAN, {t, x: 0.9, z: 2.0, ry: face(0.9, 2.0, 3.0, -3.0), worry: 1, bob: true});
  if (l1 && t > l1.s - 0.4 && t < l1.e + 0.6) { cam.position.set(3.9, 2.5, -0.2); cam.lookAt(3.0, 2.15, -3.0); cam.fov = 40; cam.updateProjectionMatrix(); }
  else if (l2 && t > l2.e) { camMove(P(4.2, 3.4, 3.6), P(4.2, 3.4, 3.6), P(0.6, 1.6, -1.6), P(0.6, 1.6, -1.6), 0, 52); }
  else camMove(P(-1.6, 2.4, 4.2), P(-1.2, 2.4, 3.6), P(4.4, 1.8, -4.4), P(3.4, 2.0, -3.4), ease(t / d), 46); };
SH.L_empty = (t, d, S) => { const l1 = S.lines[1];
  if (!l1 || t < l1.s - 0.4) { showSet('living'); const on = S.lines[0] ? t > S.lines[0].s + 2.0 : true; livLights(on ? 0.75 : 0.05);
    LINE6.forEach(([p, x, z], i) => { if (p !== SARAH) pose(p, {t, x, z, ry: face(x, z, 3.0, -3.0), worry: 0.6}); }); pose(ETHAN, {t, x: 0.9, z: 2.0, ry: face(0.9, 2.0, 3.0, -3.0), worry: 1});
    camMove(P(4.2, 3.4, 3.6), P(4.0, 3.3, 3.2), P(0.6, 1.6, -1.6), P(0.6, 1.6, -1.6), ease(t / d), 52); return; }
  showSet('ext'); SNOW.set(0, 0, 0); SNOW.pts.visible = false; cabinLights(false); extMorning(true); BG_OVR = '#f2b8a8'; CEXT.car.position.set(5.5, 0, -2); CEXT.car.rotation.y = 0.15;
  camMove(P(-10, 3, 12), P(-8, 3.4, 9), P(0, 3, -14), P(0, 3.2, -14), ease((t - l1.s) / (d - l1.s)), 46); };
SH.L_prison2 = (t, d, S) => { showSet('cell');
  pose(ETHAN_P, {t, x: -1.5, z: -1.6, ry: 0.1, sit: true, sitH: 0.62, armR: 1.0, hp: 0.45, worry: 0.9});
  camMove(P(2.0, 2.2, 3.4), P(1.2, 2.0, 1.8), P(-1.5, 1.6, -1.6), P(-1.5, 1.4, -1.6), ease(t / d), 44);
  const l1 = S.lines[1], l3 = S.lines[3]; if (l1 && t > l1.s + 1.0) { const t0 = l1.s + 1.0; ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - t0, dd, S, l3 ? l3.s - t0 + 0.4 : null,
    () => { figure2d(0, -95, 0.72, '#0c0a10', '#0c0a10', '#0c0a10', false, true); const xs = [-285, -190, -95, 0, 95, 190, 285];
      const F = [['#8a1f2b', '#c4c4c4'], ['#55606f', '#1a1414'], ['#1fa3a0', '#1a1418', '#f3d0b0', true], ['#2f5f9f', '#4a3020', '#e2b48c'], ['#e8a33d', '#f0c860', '#f6d6bb', true], ['#556b2f', '#2a2018', '#c98e66'], ['#c0394b', '#8a3b22', '#f3d3b8', true]];
      F.forEach((f, i) => figure2d(xs[i], i === 3 ? 10 : -20, 0.52, ...f)); }, 'You were never|the seventh guest.'); } };
SH.L_end_fig = (t, d) => { showSet('cell');
  pose(ETHAN_P, {t, x: -1.5, z: -1.6, ry: 0.1, sit: true, sitH: 0.62, hp: 0.3, worry: 0.9});
  pose(FIGURE, {t, x: -2.2, z: -2.15, ry: 0.3, vis: t > d * 0.35});
  camMove(P(1.2, 2.0, 2.4), P(0.4, 2.1, 1.2), P(-1.5, 1.8, -1.6), P(-2.0, 2.4, -2.0), ease(t / d), lerp(44, 34, ease(t / d))); };
