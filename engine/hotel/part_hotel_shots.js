
// ================= hotel extras =================
const FILEB = new THREE.Group(); FILEB.add(at(box(0.7, 0.05, 0.5, M('#d9a066')), 0, 0, 0)); FILEB.add(at(box(0.5, 0.02, 0.35, M('#ffffff')), 0.35, 0.03, 0.1)); FILEB.add(at(box(0.3, 0.02, 0.2, M('#cfe8ff')), -0.3, 0.03, -0.05)); FILEB.position.set(0.2, 0.8, -2.2); FILEB.rotation.y = 0.3; ROOM.add(FILEB);
const PKG = new THREE.Group(); PKG.add(at(box(0.6, 0.3, 0.45, M('#d9a066')), 0, 0, 0)); PKG.add(at(box(0.62, 0.05, 0.08, M('#c0394b')), 0, 0.15, 0)); PKG.position.set(0.3, 1.2, -1.7); OFF.add(PKG);
function RESET() { if (typeof BG_OVR !== 'undefined') BG_OVR = null; STE.mirror.material = STE.plainMat; ROOM.wdoor.visible = true; ROOM.suit.position.z = 0; ROOM.curt.visible = true; FILEB.visible = false; PKG.visible = false;
  ROOM.bed.children[2].material.color.set('#8a1f2b'); ROOM.hemi.intensity = 0.95; ROOM.key.intensity = 55; EXT.L1.intensity = 0; EXT.L2.intensity = 0; for (const s of SEC.scr) s.material.color.set('#7fd0ff'); }
function cctvH(label, t, hh, m0) {
  const id = o.getImageData(0, 0, W, H); const dd = id.data;
  for (let i = 0; i < dd.length; i += 4) { let v = dd[i] * 0.3 + dd[i + 1] * 0.59 + dd[i + 2] * 0.11; v = Math.min(255, (v - 20) * 1.35 + (Math.random() - 0.5) * 26); dd[i] = v * 0.92; dd[i + 1] = v; dd[i + 2] = v * 0.94; }
  o.putImageData(id, 0, 0); o.fillStyle = 'rgba(0,0,0,0.18)'; for (let y = 0; y < H; y += 6) o.fillRect(0, y, W, 2);
  o.fillStyle = '#ffffff'; o.font = 'bold 44px "DejaVu Sans Mono"'; o.textAlign = 'left';
  const secs = m0 * 60 + Math.floor(t * 4); const mm = Math.floor(secs / 60) % 60, ss = secs % 60;
  const y0 = LAND ? H - 150 : H - 250; o.fillStyle = 'rgba(0,0,0,0.6)'; o.fillRect(30, y0 - 50, 620, 130); o.fillRect(W - 190, y0 - 50, 170, 70); o.fillStyle = '#ffffff'; o.fillText(label, 50, y0); o.fillText(`${hh}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, 50, y0 + 60);
  if (Math.sin(t * 6) > 0) { o.fillStyle = '#ff2a2a'; o.beginPath(); o.arc(W - 150, y0 - 14, 18, 0, 7); o.fill(); o.fillStyle = '#fff'; o.fillText('REC', W - 120, y0); }
}
function panel2d(t, title, rows, hiFrom, col = '#ffd23f') { // hotel system screen
  dim(0.6); const k = ease(t / 0.5);
  o.save(); o.translate(OW / 2, 900 + (1 - k) * 120); o.globalAlpha = k;
  o.fillStyle = '#0d1a2e'; rr(-420, -330, 840, 660, 18); o.fill(); o.strokeStyle = '#5ad8c0'; o.lineWidth = 5; rr(-420, -330, 840, 660, 18); o.stroke();
  o.fillStyle = '#5ad8c0'; o.font = '800 42px "DejaVu Sans Mono"'; o.textAlign = 'center'; o.fillText(title, 0, -250);
  o.fillRect(-380, -225, 760, 3); o.textAlign = 'left'; o.font = 'bold 40px "DejaVu Sans Mono"';
  rows.forEach((r, i) => { const on = hiFrom != null && i >= hiFrom[0] && t > hiFrom[1]; if (on) { o.fillStyle = 'rgba(255,60,80,0.25)'; o.fillRect(-395, -170 + i * 92, 790, 70); }
    o.fillStyle = on ? col : '#dfefff'; o.fillText(r, -370, -120 + i * 92); });
  o.restore();
}
function victoria2d() { figure2d(0, -30, 1.4, '#1f8a5a', '#120c10', '#f3d3b8', true); }
function stampTxt(t, txt, col = '#d01828') { if (t < 0) return; const k = Math.min(1, t / 0.25); o.save(); o.translate(OW / 2, 1240); o.rotate(-0.12); o.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); o.globalAlpha = k;
  o.strokeStyle = col; o.lineWidth = 10; o.font = '900 70px Montserrat, Poppins'; o.textAlign = 'center'; const w = o.measureText(txt).width + 60; rr(-w / 2, -70, w, 100, 12); o.stroke(); o.fillStyle = col; o.fillText(txt, 0, 5); o.restore(); }
const EXTC = (t, d) => { showSet('ext'); policeLights(t); };

// ================= EP1 =================
SH.ext_hotel = (t, d, S) => { EXTC(t, d); const w = Math.min(1, t / 9);
  pose(HAYES, {t: t * 1.1, x: lerp(2.2, 0.6, w), z: lerp(2.5, -7.0, w), ry: Math.PI + 0.15, walk: w < 1 ? 1 : 0});
  pose(RACHEL, {t: t * 1.1 + 0.4, x: lerp(3.0, 1.5, w), z: lerp(3.6, -6.0, w), ry: Math.PI + 0.1, walk: w < 1 ? 1 : 0});
  camMove(P(-5, 2.2, 9), P(-3.5, 1.6, 5.5), P(0, 9, -12), P(0.5, 3.0, -9), ease(t / d), LAND ? 50 : 58); };
SH.lobby = (t, d, S) => { showSet('lobby');
  const c = {P: HAYES, x: 0.7, z: 1.6, ry: face(0.7, 1.6, -0.8, -0.8)}, m = {P: MANAGER, x: -0.8, z: -0.8, ry: face(-0.8, -0.8, 0.7, 1.6)};
  actor(c, t, S, {worry: 0.2}); actor(m, t, S, {worry: 0.7}); pose(RACHEL, {t, x: 2.2, z: 0.2, ry: face(2.2, 0.2, -0.8, -0.8), worry: 0.3, bob: true, blinks: [2.5, 7]});
  pose(OLIVIA, {t, x: -4.5, z: -6.1, ry: 0, worry: 0.5, bob: true, blinks: [1, 5]});
  const l0 = S.lines[0]; if (l0 && t < l0.e + 0.3) { if (t < 4) camMove(P(4.6, 3.6, 9), P(3.6, 3.0, 7.5), P(0, 3.2, -4), P(0.7, 2.2, 1.6), ease(t / 4), 50); else closeOn(c, t, 1, 4.3, 40); }
  else conv3(S, t, d, c, m, [P(3, 2.8, 5), P(2.6, 2.6, 4.4), P(-0.1, 1.9, 0.4), P(-0.1, 1.9, 0.4), 48]);
  ACTIVE.draw2d = (tt, dd, SS) => labels(SS, tt, [[0, 'Hayes', 'DET. MICHAEL HAYES'], [1, 'Detective', 'THOMAS REED · MANAGER'], [2, 'Richard', 'VICTIM: RICHARD BLACKWOOD']]); };
SH.corridor614 = (t, d, S) => { showSet('corridor'); const w = Math.min(1, t / 3.2);
  pose(MANAGER, {t: t * 1.1, x: 0.2, z: lerp(3.5, -1.8, w), ry: Math.PI, walk: w < 1 ? 1 : 0, talk: talk(S, t, 'T')});
  pose(HAYES, {t: t * 1.1 + 0.3, x: -0.5, z: lerp(5.2, -0.4, w), ry: Math.PI, walk: w < 1 ? 1 : 0});
  camMove(P(0.9, 2.5, 9.0), P(0.8, 2.4, 6.0), P(-1.2, 1.6, -4), P(-1.6, 1.5, -4), ease(t / d), 44); };
const BODYP = {x: -2.2, z: -3.3, ry: 0};
SH.room614_body = (t, d, S) => { showSet('room'); ROOM.hemi.intensity = 0.8;
  pose(BODY, {t, x: BODYP.x, z: BODYP.z, ry: BODYP.ry, lying: true, floorLie: true, closed: true});
  const c = {P: HAYES, x: -3.2, z: 0.4, ry: face(-3.2, 0.4, -2.2, -2.0)}, r = {P: RACHEL, x: 1.0, z: -2.6, ry: face(1.0, -2.6, 1.45, -3.75)};
  pose(HAYES, {t, x: c.x, z: c.z, ry: c.ry, hp: 0.45, worry: 0.5, bob: true, blinks: [3, 8]});
  const l1 = S.lines[1]; if (l1 && t > l1.s - 0.2) { r.ry = face(1.0, -2.6, -0.6, 1.4); actor(r, t, S, {worry: 0.5, armR: 0.6}); closeOn(r, t, -1, 4.0, 40); }
  else { pose(RACHEL, {t, x: r.x, z: r.z, ry: r.ry, hp: 0.4, worry: 0.4, bob: true}); camMove(P(1.8, 3.0, 2.6), P(1.2, 2.9, 1.6), P(-2.0, 0.2, -2.6), P(-2.0, 0.4, -2.2), ease(t / d), LAND ? 48 : 58); } };
SH.note614 = (t, d, S) => { showSet('room'); ROOM.hemi.intensity = 0.7;
  pose(BODY, {t, x: BODYP.x, z: BODYP.z, ry: BODYP.ry, lying: true, floorLie: true, closed: true});
  camMove(P(3.4, 2.2, 3.4), P(1.0, 2.4, 3.6), P(-0.4, 1.0, -2.6), P(-4.2, 1.6, 0.8), ease((t - 2) / (d - 2)), LAND ? 50 : 58);
  const l0 = S.lines[0]; if (l0 && t < l0.e + 0.4) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => note2d(tt, 'You should|never have|come back.'); }
  else ACTIVE.draw2d = (tt, dd, SS) => labels(SS, tt, [[1, 'bed', 'BED: MADE'], [1, 'Curtains', 'CURTAINS: CLOSED'], [1, 'prepared', 'PREPARED']]); };
SH.keys = (t, d, S) => { showSet('room'); ROOM.hemi.intensity = 0.8;
  pose(BODY, {t, x: BODYP.x, z: BODYP.z, ry: BODYP.ry, lying: true, floorLie: true, closed: true});
  const c = {P: HAYES, x: 0.9, z: 0.4, ry: face(0.9, 0.4, -1.6, 2.6)}, m = {P: MANAGER, x: -1.6, z: 2.6, ry: face(-1.6, 2.6, 0.9, 0.4)};
  actor(c, t, S, {worry: 0.4}); actor(m, t, S, {worry: 0.8});
  conv3(S, t, d, c, m, [P(2.6, 2.6, 3.4), P(2.4, 2.5, 3.0), P(-0.3, 1.8, 1.5), P(-0.3, 1.8, 1.5), 48]);
  ACTIVE.draw2d = (tt, dd, SS) => labels(SS, tt, [[3, 'Richard', 'THE OWNER IS THE VICTIM']]); };
function cardDraw(tt, SS) { dim(0.4); const parts = SS.card.split('|'); const a = ease(tt / 0.5); const u = LAND ? 0.9 : 1, cy = LAND ? H * 0.40 : 860;
  o.save(); o.globalAlpha = a; o.textAlign = 'center'; o.font = `800 ${96 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(255,200,60,0.7)'; o.shadowBlur = 40; o.fillText(parts[0], W / 2, cy); o.shadowBlur = 0;
  o.font = `700 ${70 * u}px Poppins`; o.fillStyle = '#ffd23f'; if (parts[1]) o.fillText(parts[1], W / 2, cy + 120 * u);
  o.font = `600 ${54 * u}px Poppins`; o.fillStyle = '#7fe0d0'; if (parts[2]) o.fillText(parts[2], W / 2, cy + 220 * u);
  o.font = `500 ${40 * u}px Poppins`; o.fillStyle = 'rgba(235,240,255,0.85)'; o.fillText('SOMEONE WAS THERE', W / 2, LAND ? H * 0.86 : 1300); o.restore(); }
SH.endcard = (t, d, S) => { showSet('corridor'); pose(FIGURE, {t, x: -0.6, z: -8.6, ry: 0.3});
  camMove(P(0.6, 2.2, 8), P(0.4, 2.1, 6.2), P(-1.4, 1.6, -4), P(-0.6, 1.8, -8.6), ease(t / d), 44); ACTIVE.draw2d = (tt, dd, SS) => cardDraw(tt, SS); };

// ================= EP2 =================
SH.reception = (t, d, S) => { showSet('lobby');
  const ol = {P: OLIVIA, x: -4.5, z: -6.1, ry: 0}, c = {P: HAYES, x: -4.0, z: -3.4, ry: face(-4.0, -3.4, -4.5, -6.1)};
  actor(ol, t, S, {worry: 0.6}); actor(c, t, S, {worry: 0.2});
  if (t < 2.2) camMove(P(-1.0, 2.8, 2.0), P(-2.0, 2.7, 0.8), P(-4.5, 1.8, -5.6), P(-4.5, 2.0, -5.8), ease(t / 2.2), 46); else closeOn(ol, t, 1, 4.0, 40);
  ACTIVE.draw2d = (tt, dd, SS) => labels(SS, tt, [[0, 'Blackwood', 'OLIVIA · RECEPTION'], [0, 'angry', 'HE WANTED ROOM 614']]); };
SH.t_history = (t, d, S) => { showSet('office');
  const m = {P: MANAGER, x: 0, z: -2.7, ry: 0, sit: true, sitH: 0.55}, c = {P: HAYES, x: 0.9, z: 0.6, ry: face(0.9, 0.6, 0, -2.7)};
  actor(m, t, S, {worry: 0.6}); actor(c, t, S, {worry: 0.3});
  const l0 = S.lines[0], f = l0 ? l0.s + (l0.e - l0.s) * 0.36 : 99, g = l0 ? l0.s + (l0.e - l0.s) * 0.78 : 99;
  if (t > f && t < g) { closeOn(m, t, 1, 4.6, 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { photo2d(tt - f, dd, S, null, victoria2d, ''); o.save(); o.fillStyle = '#ffd23f'; o.font = '800 60px Montserrat, Poppins'; o.textAlign = 'center'; o.fillText('VICTORIA LANE · 2015', OW / 2, 430); o.restore(); }; }
  else { closeOn(m, t, -1, 4.6, 40); } };
SH.suite_el = (t, d, S) => { showSet('suite');
  const el = {P: ELEANOR, x: -1.5, z: -0.8, ry: Math.PI / 2, sit: true, sitH: 0.55}, c = {P: HAYES, x: 1.3, z: -0.2, ry: face(1.3, -0.2, -1.5, -0.8)};
  actor(el, t, S, {worry: 0.9}); actor(c, t, S, {worry: 0.3});
  const l0 = S.lines[0], f = l0 ? l0.s + (l0.e - l0.s) * 0.45 : 99;
  if (t > f && t < l0.e + 0.5) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => note2d(tt - f, 'The woman|from Room 614|is still alive.'); closeOn(el, t, 1, 4.3, 40); }
  else { closeOn(el, t, t > 9 ? -1 : 1, 4.3, 40); ACTIVE.draw2d = (tt, dd, SS) => labels(SS, tt, [[0, 'Three', 'ELEANOR · HIS WIFE'], [1, 'find', 'WHO CHECKED INTO 614?']]); } };
SH.cctv_daniel = (t, d, S) => { const l1 = S.lines[1];
  if (!l1 || t < l1.s - 0.2) { showSet('lobby'); const w = Math.min(1, t / 11);
    pose(DANIEL, {t: t * 1.1, x: lerp(1.2, 5.0, w), z: lerp(6.0, -6.0, w), ry: face(1.2, 6.0, 5.0, -6.0), walk: w < 1 ? 0.8 : 0, armR: 0.2});
    const cs = new THREE.Group(); camMove(P(-4.5, 4.2, 5.0), P(-4.5, 4.2, 5.0), P(1.8, 1.2, 3.5), P(4.4, 1.2, -4.5), ease(t / 11), LAND ? 50 : 56);
    ACTIVE.post = (q) => cctvH('CAM 02 · LOBBY', q, '21', 47); ACTIVE.draw2d = (tt, dd, SS) => labels(SS, tt, [[0, 'Daniel', 'DANIEL FOSTER'], [0, 'Missing', 'MISSING 6 MONTHS']]); }
  else { showSet('security'); for (const s of SEC.scr) s.material.color.set('#c8d0d8');
    const r = {P: RACHEL, x: -0.7, z: -1.6, ry: face(-0.7, -1.6, 1.1, -0.6)}; actor(r, t, S, {worry: 0.5}); pose(HAYES, {t, x: 1.1, z: -0.6, ry: face(1.1, -0.6, -0.7, -1.6), worry: 0.6});
    closeOn(r, t, -1, 4.0, 40); ACTIVE.draw2d = () => labels(S, t, [[1, 'eight', 'ROOM 812']]); } };
SH.room812 = (t, d, S) => { showSet('room'); ROOM.bed.children[2].material.color.set('#1f6f7a'); ROOM.curt.visible = false;
  const l0 = S.lines[0], op = l0 ? l0.s + (l0.e - l0.s) * 0.3 : 99, ph = l0 ? l0.s + (l0.e - l0.s) * 0.45 : 99;
  if (t > op) { ROOM.wdoor.visible = false; ROOM.suit.position.z = 0.7; }
  pose(HAYES, {t, x: 1.8, z: 1.0, ry: face(1.8, 1.0, 3.6, 2.6), hp: 0.2, worry: 0.6, armR: t > op ? 0.8 : 0, bob: true});
  camMove(P(-1.0, 2.5, 3.6), P(-0.2, 2.3, 3.4), P(-0.2, 1.4, -2.6), P(3.4, 1.0, 2.6), ease(t / op), LAND ? 50 : 56);
  if (t > ph) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { photo2d(tt - ph, dd, S, null, victoria2d, ''); const l = S.lines[0], kk = l ? l.s + (l.e - l.s) * 0.72 : 99;
    if (tt > kk) { o.save(); o.globalAlpha = Math.min(1, (tt - kk) / 0.4); o.fillStyle = '#ffd23f'; o.font = '800 58px Montserrat, Poppins'; o.textAlign = 'center'; o.fillText('VICTORIA = ELEANOR?', OW / 2, 430); o.restore(); } }; } };
SH.keycard = (t, d, S) => { const l1 = S.lines[1];
  if (!l1 || t < l1.s - 0.2) { showSet('security'); camMove(P(0, 1.9, 1.2), P(0, 1.9, 0.6), P(0, 1.9, -3.9), P(0, 1.9, -3.9), ease(t / d), 50);
    ACTIVE.ovl = true; const l0 = S.lines[0], hi = l0 ? l0.s + (l0.e - l0.s) * 0.3 : 99;
    ACTIVE.draw2d = (tt) => panel2d(tt, 'KEY CARD LOG · 6F', ['22:12  812  R.BLACKWOOD', '22:30  TIME OF DEATH', '22:45  614  R.BLACKWOOD', '       ROOM 614: DISABLED'], [2, hi]); }
  else { showSet('office'); const m = {P: MANAGER, x: 0, z: -2.7, ry: 0, sit: true, sitH: 0.55}; actor(m, t, S, {worry: 0.2, blinks: [3]});
    camMove(P(1.6, 2.4, 2.2), P(1.0, 2.2, 1.2), P(0, 1.9, -2.7), P(0, 2.0, -2.7), ease((t - l1.s) / 3), 40);
    ACTIVE.draw2d = () => labels(S, t, [[1, 'Thomas', 'ONLY HE COULD OVERRIDE IT']]); } };

// ================= EP3 =================
function reflectPhoto() { o.fillStyle = '#3a2a4a'; o.fillRect(-330, -370, 660, 580);
  o.fillStyle = '#1a2a5a'; o.fillRect(60, -340, 240, 300); o.strokeStyle = '#d9c9a8'; o.lineWidth = 8; o.strokeRect(60, -340, 240, 300);
  figure2d(-200, -10, 0.85, '#2a2a35', '#6a6a6a', '#e8c09a'); figure2d(-60, -10, 0.85, '#5a6070', '#8a8a8a', '#f0c9a8');
  o.save(); o.globalAlpha = 0.55; figure2d(180, -150, 0.55, '#1f8a5a', '#120c10', '#f3d3b8', true); o.fillStyle = '#ffffff'; o.beginPath(); o.ellipse(215, -150, 30, 20, 0, 0, 7); o.fill(); o.restore(); }
SH.photo_reflect = (t, d, S) => { showSet('office'); camMove(P(1.4, 2.6, 2.4), P(0.6, 2.2, 0.4), P(0, 1.0, -1.8), P(0, 1.0, -1.8), ease(t / 3), 46);
  const l0 = S.lines[0], f = l0 ? l0.s + (l0.e - l0.s) * 0.2 : 99, z = l0 ? l0.s + (l0.e - l0.s) * 0.62 : 99;
  if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { photo2d(tt - f, dd, S, null, reflectPhoto, ''); if (tt > z) { const k = ease((tt - z) / 0.5); o.save(); o.strokeStyle = '#ff3a50'; o.lineWidth = 8; o.globalAlpha = k; o.beginPath(); o.arc(OW / 2 + 190, 900 - 150 * 0.9, 150, 0, 7); o.stroke();
    o.fillStyle = '#ffd23f'; o.font = '800 56px Montserrat, Poppins'; o.textAlign = 'center'; o.fillText('HOSPITAL BRACELET', OW / 2, 430); o.restore(); } }; } };
SH.el_baby = (t, d, S) => { showSet('suite');
  const el = {P: ELEANOR, x: 2.2, z: -2.6, ry: face(2.2, -2.6, 0, 0.6)}, c = {P: HAYES, x: 0, z: 0.6, ry: face(0, 0.6, 2.2, -2.6)};
  actor(el, t, S, {worry: 1}); actor(c, t, S, {worry: 0.5}); closeOn(el, t, t > 6 ? 1 : -1, 4.2, 40);
  ACTIVE.draw2d = (tt, dd, SS) => labels(SS, tt, [[0, 'daughter', 'HER BABY WAS TAKEN'], [0, 'killed', 'VICTORIA WAS SILENCED']]); };
SH.daniel_apt = (t, d, S) => { showSet('apt');
  const df = {P: DANIEL, x: 0, z: -2.3, ry: 0, sit: true, sitH: 0.55}, c = {P: HAYES, x: 0.5, z: 1.4, ry: face(0.5, 1.4, 0, -2.3)};
  actor(df, t, S, {worry: 0.4, smile: t < 2}); actor(c, t, S, {worry: 0.3});
  if (t < 1.8) camMove(P(-2.0, 2.6, 3.4), P(-1.6, 2.5, 3.0), P(0, 1.5, -2.3), P(0, 1.6, -2.3), ease(t / 1.8), 50); else closeOn(df, t, 1, 5.2, 40);
  ACTIVE.draw2d = (tt, dd, SS) => labels(SS, tt, [[0, 'Victoria', 'VICTORIA\'S BROTHER'], [0, 'Ask', 'WHERE WAS THOMAS AT 22:30?']]); };
SH.garage = (t, d, S) => { showSet('garage');
  const m = {P: MANAGER, x: 1.7, z: -1.0, ry: face(1.7, -1.0, 2.0, 2.2)}, c = {P: HAYES, x: 2.0, z: 2.2, ry: face(2.0, 2.2, 1.7, -1.0)};
  actor(m, t, S, {worry: 0.9}); actor(c, t, S, {worry: 0.4}); pose(RACHEL, {t, x: 3.4, z: 1.6, ry: face(3.4, 1.6, 1.7, -1.0), worry: 0.4, armR: 0.5});
  closeOn(m, t, -1, 4.3, 40); ACTIVE.draw2d = (tt, dd, SS) => labels(SS, tt, [[0, 'Richard', 'THOMAS REED?'], [0, 'Eleanor', 'HE BLAMES ELEANOR']]); };
SH.mirror = (t, d, S) => { showSet('suite'); const l0 = S.lines[0], f = l0 ? l0.s + (l0.e - l0.s) * 0.5 : 99;
  if (t > f - 0.6) STE.mirror.material = STE.lipMat;
  camMove(P(0.4, 2.4, 2.6), P(2.9, 1.95, -2.4), P(2.4, 1.6, -4.8), P(3.0, 1.9, -4.9), ease(t / d), LAND ? 44 : 50); };
SH.reveal614 = (t, d, S) => { showSet('room'); FILEB.visible = true; ROOM.hemi.intensity = 0.85;
  const r = {P: RACHEL, x: 1.4, z: -0.8, ry: face(1.4, -0.8, -0.6, 1.2)}, c = {P: HAYES, x: -0.6, z: 1.2, ry: face(-0.6, 1.2, 1.4, -0.8)};
  actor(r, t, S, {worry: 0.6, armR: talk(S, t, 'R') ? 0.5 : 0}); actor(c, t, S, {worry: 0.7});
  const l0 = S.lines[0], l1 = S.lines[1], f = l0 ? l0.s + (l0.e - l0.s) * 0.55 : 99;
  if (t < (l1 ? l1.s - 0.2 : 99)) { if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => { panel2d(tt - f, 'DENTAL RECORDS · 2015', ['CASE: ROOM 614', 'FILED AS: VICTORIA LANE', 'MATCH: ELEANOR', '       BLACKWOOD'], [2, f + 1.2]); }; } closeOn(r, t, -1, 4.2, 40); }
  else { closeOn(c, t, 1, 4.3, 40);
    ACTIVE.draw2d = (tt, dd, SS) => labels(SS, tt, [[1, 'carpet', 'THE BODY: THOMAS REED'], [1, 'calling', '"THOMAS" WAS RICHARD']]); } };
SH.package = (t, d, S) => { showSet('office'); PKG.visible = true; const l0 = S.lines[0], l1 = S.lines[1];
  const c = {P: HAYES, x: 0, z: -2.7, ry: 0, sit: true, sitH: 0.55};
  if (!l1 || t < l1.s - 0.2) { pose(HAYES, {t, x: c.x, z: c.z, ry: c.ry, sit: true, sitH: 0.55, hp: 0.35, worry: 0.6, armR: 0.9, bob: true, blinks: [2, 7]});
    camMove(P(1.4, 2.6, 1.0), P(1.0, 2.4, 0.6), P(0.2, 1.2, -1.7), P(0.2, 1.4, -1.9), ease(t / 4), 46);
    const f = l0 ? l0.s + (l0.e - l0.s) * 0.28 : 99, g = l0 ? l0.s + (l0.e - l0.s) * 0.62 : 99;
    if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => { if (tt < g) panel2d(tt - f, 'KEY CARD', ['', '   GRAND ROYAL', '   ROOM  614', ''], [2, f + 0.6]); else photo2d(tt - g, dd, S, null, () => { figure2d(-80, -30, 1.2, '#1f8a5a', '#120c10', '#f3d3b8', true); figure2d(150, 60, 0.75, '#ffd23f', '#3a2218', '#f3d3b8', true); }, ''); }; } }
  else { pose(HAYES, {t, x: c.x, z: c.z, ry: c.ry, sit: true, sitH: 0.55, worry: 1, bob: true}); closeOn(c, t, 1, 4.0, 40);
    ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => panel2d(tt - l1.s, 'RESERVATIONS · NIGHT OF MURDER', ['ROOM 614', 'CHECK-IN 21:58', 'GUEST: MICHAEL', '       HAYES'], [2, l1.s + (l1.e - l1.s) * 0.6]); } };
