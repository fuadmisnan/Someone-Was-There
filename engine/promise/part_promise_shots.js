
// ================= promise helpers =================
function RESET() { BG_OVR = null; flatMood('emma'); STN.train.position.x = 0; STN.train.visible = true; STR.car.position.set(14, 0, 0.6); STR.car.visible = true; CAF.box.visible = true; FLAT.lamp.intensity = 14; }
function lab(txt) { o.save(); o.font = `800 ${LAND ? 52 : 58}px Montserrat, Poppins`; o.textAlign = 'center'; o.fillStyle = '#ffd23f'; o.lineWidth = 10; o.strokeStyle = '#0b0910'; o.lineJoin = 'round';
  const y = LAND ? H * 0.15 : 300; o.strokeText(txt, W / 2, y); o.fillText(txt, W / 2, y); o.restore(); }
function labT(t, spec) { let cur = null; for (const [t0, l] of spec) if (t >= t0) cur = l; if (cur) lab(cur); }
const LBL_ = (t, spec) => { ACTIVE.draw2d = () => labT(t, spec); };
const fr = (S, i, f) => { const l = S.lines[i]; return l ? l.s + (l.e - l.s) * f : 999; };
const inL = (S, t, i) => { const l = S.lines[i]; return l && t > l.s - 0.2 && t < l.e + 0.3; };
const big = (txt, y = 430, col = '#ffd23f') => { o.save(); o.fillStyle = col; o.font = '800 58px Montserrat, Poppins'; o.textAlign = 'center'; o.lineWidth = 10; o.strokeStyle = '#0b0910'; o.lineJoin = 'round'; o.strokeText(txt, OW / 2, y); o.fillText(txt, OW / 2, y); o.restore(); };
function necklace2d(t) { dim(0.5); const k = ease(t / 0.6); o.save(); o.translate(OW / 2, 880); o.globalAlpha = k; o.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k);
  o.strokeStyle = '#e8e8f0'; o.lineWidth = 6; o.beginPath(); o.moveTo(-260, -320); o.quadraticCurveTo(0, 120, 260, -320); o.stroke();
  const sw = Math.sin(t * 2) * 0.1; o.rotate(sw); o.translate(0, -60); o.fillStyle = '#f4f4ff'; o.shadowColor = '#ffffff'; o.shadowBlur = 40 + 20 * Math.sin(t * 4);
  o.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 40 : 95, a = -Math.PI / 2 + i * Math.PI / 5; o.lineTo(Math.cos(a) * r, 60 + Math.sin(a) * r); } o.closePath(); o.fill(); o.restore(); }
function envelope2d(t, stampAt) { dim(0.55); const k = ease(t / 0.5); o.save(); o.translate(OW / 2, 880 + (1 - k) * 100); o.globalAlpha = k; o.rotate(-0.05);
  o.fillStyle = '#f6efdc'; o.fillRect(-400, -250, 800, 500); o.strokeStyle = '#d8c8a8'; o.lineWidth = 4; o.beginPath(); o.moveTo(-400, -250); o.lineTo(0, 40); o.lineTo(400, -250); o.stroke();
  o.fillStyle = '#2a2a6a'; o.font = 'italic 46px "DejaVu Serif", serif'; o.textAlign = 'left'; ['Miss Emma Williams', '14 Carlton Road', 'London'].forEach((l, i) => o.fillText(l, -230, 90 + i * 56));
  o.fillStyle = '#c0392b'; o.fillRect(250, -220, 110, 130);
  if (t > stampAt) { const s = Math.min(1, (t - stampAt) / 0.25); o.save(); o.rotate(-0.18); o.scale(1.5 - 0.5 * s, 1.5 - 0.5 * s); o.globalAlpha = s; o.strokeStyle = '#d01828'; o.lineWidth = 10; o.font = '900 64px Montserrat'; o.textAlign = 'center'; rr(-330, -100, 660, 110, 14); o.stroke(); o.fillStyle = '#d01828'; o.fillText('ADDRESS UNKNOWN', 0, -22); o.restore(); }
  o.restore(); }
function letter2d(t, lines, upto) { dim(0.6); const k = ease(t / 0.6); o.save(); o.translate(OW / 2, 880); o.globalAlpha = k; o.rotate(0.02);
  o.fillStyle = '#fbf5e6'; o.fillRect(-400, -520, 800, 1000); o.strokeStyle = 'rgba(120,150,200,0.35)'; o.lineWidth = 2; for (let y = -420; y < 460; y += 64) { o.beginPath(); o.moveTo(-360, y); o.lineTo(360, y); o.stroke(); }
  o.fillStyle = '#2a2a6a'; o.font = 'italic 44px "DejaVu Serif", serif'; o.textAlign = 'left'; lines.slice(0, upto).forEach((l, i) => o.fillText(l, -350, -435 + i * 64)); o.restore(); }
function phoneMsg(t, showText) { dim(0.45); const k = ease(Math.min(1, t / 0.5)); o.save(); o.translate(OW / 2, 900 + (1 - k) * 200);
  o.fillStyle = '#111218'; rr(-250, -470, 500, 940, 60); o.fill(); o.fillStyle = '#1c2540'; rr(-230, -445, 460, 890, 46); o.fill();
  o.textAlign = 'center'; o.fillStyle = 'rgba(255,255,255,0.75)'; o.font = '600 30px Poppins'; o.fillText('Unknown number', 0, -380);
  o.fillStyle = '#f6f0e2'; rr(-190, -330, 380, 330, 14); o.fill(); o.fillStyle = '#4a3a6a'; o.fillRect(-170, -310, 340, 270); for (let i = 0; i < 6; i++) { o.fillStyle = '#ffd38a'; o.beginPath(); o.arc(-140 + i * 56, -290, 8, 0, 7); o.fill(); }
  figure2d(-50, -150, 0.7, '#2a3140', '#4a2e1c', '#efc49c'); figure2d(60, -150, 0.7, '#c0392b', '#f0cf6a', '#f6d9c4', true);
  if (showText) { o.fillStyle = '#2f3b66'; rr(-200, 40, 400, 170, 30); o.fill(); o.fillStyle = '#ffffff'; o.font = '600 42px Poppins'; o.textAlign = 'left'; o.fillText("He's moved on.", -170, 110); o.fillText('You should too.', -170, 170); }
  o.restore(); }
function familyPhoto() { o.fillStyle = '#9fdcff'; o.fillRect(-330, -370, 660, 260); o.fillStyle = '#5ac86a'; o.fillRect(-330, -110, 660, 320); o.fillStyle = '#f2c94c'; o.fillRect(-120, -300, 240, 220); o.fillStyle = '#c0634a'; o.beginPath(); o.moveTo(-150, -300); o.lineTo(0, -380); o.lineTo(150, -300); o.fill();
  figure2d(-130, 20, 0.95, '#2fa8b8', '#6a3a22', '#f6d6bb', true); figure2d(140, 20, 0.95, '#3a5a9a', '#2a1e18', '#e3b48c'); figure2d(10, 100, 0.55, '#ffd23f', '#6a3a22', '#f6d6bb', true); }

// ================= EP1 =================
SH.station_promise = (t, d, S) => { const l1 = S.lines[1];
  if (t < l1.s + 3.2) { showSet('station'); const dn = {P: DANIEL, x: 1.0, z: -1.0, ry: face(1.0, -1.0, -1.0, 0.0)}, em = {P: EMMA, x: -1.0, z: 0.0, ry: face(-1.0, 0.0, 1.0, -1.0)};
    actor(dn, t, S, {worry: 0.5}); actor(em, t, S, {worry: 0.7});
    if (t < l1.s) closeOn(dn, t, 1.5, 3.8, 40); else camMove(P(-6, 3.4, 4.5), P(-7.5, 3.6, 5.5), P(0, 1.4, -1), P(0, 1.6, -1.5), ease((t - l1.s) / 3.2), 44); }
  else { showSet('street'); const k = Math.min(1, (t - l1.s - 3.2) / 4); pose(EMMA2, {t: t * 1.1, x: lerp(-3, 1, k), z: -3.4, ry: Math.PI / 2, walk: 1, armR: 0.3}); pose(LILY, {t: t * 1.1 + 0.3, x: lerp(-2.2, 1.8, k), z: -3.0, ry: Math.PI / 2, walk: 1, armL: 0.4});
    camMove(P(-2.5, 2.2, 3.6), P(0.0, 2.2, 3.6), P(-1.5, 1.4, -3.4), P(1.5, 1.4, -3.4), k, 46); ACTIVE.draw2d = () => labT(t, [[fr(S, 1, 0.75), 'ANOTHER MAN\'S RING']]); } };
SH.bookshop = (t, d, S) => { showSet('bookshop');
  const em = {P: EMMA, x: 2.6, z: -2.3, ry: 0}, dn = {P: DANIEL, x: 1.0, z: lerp(2.4, -0.4, Math.min(1, t / 3)), ry: face(1.0, -0.4, 2.6, -2.3)};
  pose(EMMA, {t, x: em.x, z: em.z, ry: em.ry, smile: true, bob: true, blinks: [2, 5]}); pose(DANIEL, {t: t * 1.1, x: dn.x, z: dn.z, ry: t < 3 ? Math.PI : dn.ry, walk: t < 3 ? 1 : 0, smile: t > 3});
  camMove(P(4.0, 2.4, 2.0), P(3.6, 2.3, 1.2), P(2.4, 1.6, -2.2), P(1.6, 1.6, -1.2), ease(t / d), 46); LBL_(t, [[1.2, 'EMMA WILLIAMS · BOOKSHOP'], [fr(S, 0, 0.55), 'DANIEL CARTER · MUSICIAN']]); };
SH.river = (t, d, S) => { showSet('river'); const k = Math.min(1, t / 3);
  const dn = {P: DANIEL, x: lerp(-3.4, 1.0, k), z: 0.2, ry: t < 3 ? Math.PI / 2 : face(1.0, 0.2, -1.0, 0.2)}, em = {P: EMMA, x: lerp(-5.4, -1.0, k), z: 0.2, ry: t < 3 ? Math.PI / 2 : face(-1.0, 0.2, 1.0, 0.2)};
  actor(dn, t, S, {walk: t < 3 ? 1 : 0, smile: true, armL: 0.3}); actor(em, t, S, {walk: t < 3 ? 1 : 0, smile: true, armR: 0.3});
  if (t < 3) camMove(P(-2, 1.8, 6), P(0, 1.8, 5.2), P(-2, 1.4, 0), P(0, 1.5, 0), ease(t / 3), 44); else closeOn(curSpk(S, t) === 'E' ? em : dn, t, curSpk(S, t) === 'E' ? -1.5 : 1.5, 3.8, 40);
  ACTIVE.filter = 'saturate(1.15)'; };
SH.station_night = (t, d, S) => { showSet('station');
  const dn = {P: DANIEL, x: 1.0, z: -1.0, ry: face(1.0, -1.0, -1.0, 0.0)}, em = {P: EMMA, x: -1.0, z: 0.0, ry: face(-1.0, 0.0, 1.0, -1.0)};
  actor(dn, t, S, {worry: 0.6}); actor(em, t, S, {worry: 0.9, armR: inL(S, t, 3) ? 0.8 : 0});
  if (t < S.lines[1].s - 0.2) { camMove(P(4, 2.2, 3), P(3, 2.0, 2.6), P(0, 1.4, -1), P(0, 1.6, -0.5), ease(t / S.lines[1].s), 44); LBL_(t, [[1.0, 'HIS FATHER: SERIOUSLY ILL'], [fr(S, 0, 0.6), 'A JOB OVERSEAS']]); return; }
  conv3(S, t, d, em, dn, [P(3, 2.4, 3), P(3, 2.4, 3), P(0, 1.6, -0.4), P(0, 1.6, -0.4), 44], -1.5, 1.5);
  const f = fr(S, 3, 0.35); if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => necklace2d(tt - f); } };
SH.phone_msg = (t, d, S) => { showSet('flat'); flatMood('emma'); const em = {P: EMMA, x: 0, z: 0.8, ry: Math.PI, sit: true, sitH: 0.5};
  actor(em, t, S, {phoneR: true, worry: t > 6 ? 1 : 0.4}); closeOn(em, t, 0.6, 3.8, 40);
  const f = fr(S, 0, 0.5); if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phoneMsg(tt - f, tt > S.lines[1].s - 0.3); } else LBL_(t, [[0.5, '1 YEAR LATER']]); };
SH.emma_wait = (t, d, S) => { const f = fr(S, 0, 0.62);
  if (t < f) { showSet('flat'); flatMood('emma'); pose(EMMA, {t, x: 2.4, z: -2.6, ry: Math.PI, worry: 0.8, bob: true}); camMove(P(-1.4, 2.0, 2.4), P(-0.6, 2.0, 1.6), P(2.4, 1.8, -3.4), P(2.4, 1.8, -3.4), ease(t / f), 42); }
  else { showSet('station'); STN.train.position.x = lerp(-30, 0, ease((t - f) / 2.5)); pose(DANIEL2, {t, x: 1.0, z: -1.4, ry: 0, smile: false, worry: 0.3, vis: t > f + 1.6}); camMove(P(1.2, 1.9, 3.2), P(1.1, 1.9, 2.6), P(1.0, 2.0, -1.4), P(1.0, 2.1, -1.4), ease((t - f) / 3), 40);
    LBL_(t, [[f + 0.4, '10 YEARS LATER']]); } };
SH.endcard = (t, d, S) => { showSet('river'); camMove(P(0, 2.2, 7), P(0, 2.6, 9), P(0, 2, -40), P(0, 3, -40), ease(t / d), 44); ACTIVE.draw2d = (tt, dd, SS) => cardDraw(tt, SS); };

// ================= EP2 =================
SH.hospital = (t, d, S) => { showSet('hospital'); pose(MOTHER, {t, x: -1.2, z: -2.1, ry: 0, lying: true, closed: true});
  const em = {P: EMMA, x: 0.4, z: 0.2, ry: -Math.PI / 2, sit: true, sitH: 0.5}, m = {P: DOCTOR, x: 1.4, z: -1.4, ry: face(1.4, -1.4, 0.4, 0.2)};
  em.ry = face(0.4, 0.2, 1.4, -1.4); actor(em, t, S, {worry: 0.9}); actor(m, t, S, {worry: 0.2});
  if (t < S.lines[1].s - 0.2) { camMove(P(-3.2, 2.5, 1.8), P(-2.8, 2.4, 1.4), P(-1.0, 1.0, -1.8), P(0.6, 1.5, -1.0), ease(t / S.lines[1].s), 46); LBL_(t, [[fr(S, 0, 0.3), 'DR. MICHAEL ANDERSON']]); }
  else conv3(S, t, d, m, em, [P(3, 2.4, 2), P(3, 2.4, 2), P(0.9, 1.6, -0.6), P(0.9, 1.6, -0.6), 44], 0.8, -0.8); };
SH.wedding = (t, d, S) => { const f = fr(S, 0, 0.42);
  if (t < f) { showSet('wedding'); pose(EMMA2, {t, x: -0.5, z: -2.0, ry: Math.PI / 2 - 0.3, smile: true, armR: 0.4}); pose(MICHAEL, {t, x: 0.5, z: -2.0, ry: -Math.PI / 2 + 0.3, smile: true, armL: 0.4}); pose(LILY, {t, x: 1.6, z: -0.6, ry: Math.PI, smile: true, vis: t > f * 0.6});
    camMove(P(0, 1.8, 4.5), P(0, 1.7, 3.0), P(0, 1.6, -2), P(0, 1.7, -2), ease(t / f), 44); LBL_(t, [[1.0, 'EMMA & MICHAEL'], [f * 0.6, 'AND LILY']]); }
  else { showSet('studio'); pose(DANIEL, {t, x: 0, z: -1.4, ry: Math.PI, sit: true, sitH: 0.55, worry: 0.9, hp: 0.4, bob: true}); camMove(P(-2.0, 2.1, -3.0), P(-1.6, 2.0, -3.1), P(0, 1.8, -1.4), P(0, 1.8, -1.4), ease((t - f) / (d - f)), 42);
    LBL_(t, [[fr(S, 0, 0.55), 'HIS FATHER DIED'], [fr(S, 0, 0.72), 'THE COMPANY COLLAPSED'], [fr(S, 0, 0.88), 'EVERY LETTER: RETURNED']]); } };
const STREET_P = () => ({em: {P: EMMA2, x: -0.6, z: -3.6, ry: face(-0.6, -3.6, 1.4, -2.6)}, ly: {P: LILY, x: -1.1, z: -3.0, ry: face(-1.1, -3.0, 1.4, -2.6)}, dn: {P: DANIEL2, x: 1.4, z: -2.6, ry: face(1.4, -2.6, -0.6, -3.6)}});
SH.street = (t, d, S) => { showSet('street'); const p = STREET_P(); actor(p.em, t, S, {worry: 0.8, armL: 0.3}); actor(p.ly, t, S, {armR: 0.4}); actor(p.dn, t, S, {worry: 0.6});
  if (inL(S, t, 0)) { camMove(P(-2.4, 1.4, -0.4), P(-2.4, 1.3, -0.4), P(-1.1, 1.3, -3), P(-1.1, 1.3, -3), 0, 40); ACTIVE.draw2d = () => lab('LILY'); }
  else conv3(S, t, d, p.dn, p.em, [P(0, 2.4, 2), P(0, 2.4, 2), P(0.4, 1.8, -3), P(0.4, 1.8, -3), 44], 0.8, -0.8); };
SH.car = (t, d, S) => { showSet('street'); const p = STREET_P(); STR.car.position.set(lerp(14, 2.6, ease(Math.min(1, t / 1.5))), 0, -0.6);
  const m = {P: MICHAEL, x: 1.6, z: -1.4, ry: face(1.6, -1.4, -0.6, -3.6)}; actor(m, t, S, {smile: t < 2, vis: t > 1.2}); actor(p.em, t, S, {worry: 0.9}); pose(LILY, {t, x: -1.1, z: -3.0, ry: Math.PI / 2}); actor(p.dn, t, S, {worry: 1});
  if (t < 1.4) camMove(P(-3, 1.8, 2), P(-3, 1.8, 2), P(3, 1, -0.6), P(2, 1, -1), ease(t / 1.4), 44); else if (inL(S, t, 0)) { closeOn(m, t, -1.6, 3.8, 40); ACTIVE.draw2d = () => labT(t, [[fr(S, 0, 0.55), 'MICHAEL · EMMA\'S HUSBAND']]); } else closeOn(p.em, t, 1.6, 3.8, 40); };
SH.suitcase = (t, d, S) => { showSet('flat'); flatMood('daniel'); FLAT.lamp.intensity = 10; pose(DANIEL2, {t, x: -1.8, z: 1.6, ry: Math.PI, hp: 0.5, armR: 0.9, worry: 0.8, bob: true});
  camMove(P(0.4, 2.4, 1.2), P(-0.4, 2.2, 1.0), P(-1.8, 0.3, 0.6), P(-1.8, 0.3, 0.6), ease(t / 3), 42); const f = fr(S, 0, 0.45); if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => envelope2d(tt - f, fr(S, 0, 0.75) - f); } };
SH.shop_clue = (t, d, S) => { showSet('bookshop'); const sk = {P: SHOPK, x: 2.6, z: -2.3, ry: face(2.6, -2.3, 0.8, 0.2)}, dn = {P: DANIEL2, x: 0.8, z: 0.2, ry: face(0.8, 0.2, 2.6, -2.3)};
  actor(sk, t, S); actor(dn, t, S, {worry: t > 6 ? 1 : 0.5}); if (t < fr(S, 0, 0.85)) closeOn(sk, t, 0.8, 3.8, 40); else closeOn(dn, t, 0.6, 3.4, 40); LBL_(t, [[fr(S, 0, 0.9), 'MICHAEL?']]); };

// ================= EP3 =================
const CAF_P = () => ({em: {P: EMMA2, x: -0.9, z: -1.4, ry: Math.PI / 2, sit: true, sitH: 0.55}, dn: {P: DANIEL2, x: 0.9, z: -1.4, ry: -Math.PI / 2, sit: true, sitH: 0.55}});
const MOTHER_LINES = ['My dear Emma,', 'I hid his letters.', 'The photo, the message,', 'that was me.', 'I was dying, and I', 'couldn\'t leave you', 'waiting for a man', 'across the world.', 'Michael never knew.', 'He only ever asked', 'if you were all right.', '               — Mum'];
SH.cafe_box = (t, d, S) => { showSet('cafe'); const p = CAF_P(); actor(p.em, t, S, {worry: 0.9, armR: 0.6}); actor(p.dn, t, S, {worry: 0.8});
  const l1 = S.lines[1]; if (t < l1.s - 0.2) { if (t < 2.5) camMove(P(-3, 2.6, 2.4), P(-2.4, 2.4, 1.8), P(0, 1.0, -1.4), P(0, 1.1, -1.4), ease(t / 2.5), 44); else closeOn(p.em, t, -0.8, 3.6, 40); LBL_(t, [[2.6, 'HIS LETTERS. NEVER OPENED.']]); }
  else { closeOn(p.em, t, 0.8, 3.6, 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => letter2d(tt - l1.s, MOTHER_LINES, Math.min(12, 1 + Math.floor((tt - l1.s) / (l1.e - l1.s) * 12))); } };
SH.cafe_talk = (t, d, S) => { showSet('cafe'); CAF.box.visible = false; const p = CAF_P(); actor(p.em, t, S, {worry: 1, armR: inL(S, t, 2) ? 0.8 : 0}); actor(p.dn, t, S, {worry: 0.8});
  conv3(S, t, d, p.dn, p.em, [P(0, 2.4, 1.6), P(0, 2.4, 1.6), P(0, 1.5, -1.4), P(0, 1.5, -1.4), 44], -0.8, 0.8);
  const f = fr(S, 2, 0.2); if (t > f && t < S.lines[3].s) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => necklace2d(tt - f); } };
SH.stage = (t, d, S) => { showSet('stage'); pose(DANIEL2, {t, x: 0.3, y: 0.8, z: -1.3, ry: Math.PI, sit: true, sitH: 0.5, armR: 0.6 + 0.1 * Math.sin(t * 6), armL: 0.6 + 0.1 * Math.sin(t * 6 + 1), bob: true});
  if (t < fr(S, 0, 0.62)) { camMove(P(5.5, 2.4, 3.5), P(3.4, 2.3, 0.6), P(0.3, 1.8, -1.6), P(0.3, 2.2, -1.6), ease(t / 5), 44); LBL_(t, [[2.6, '"THE LAST PROMISE YOU MADE"']]); }
  else { const f = fr(S, 0, 0.62), g = S.lines[1].s - 0.3; camMove(P(1.6, 2.6, 1.0), P(1.6, 2.6, 1.0), P(0.3, 2.2, -1.6), P(0.3, 2.2, -1.6), 0, 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - f, dd, S, g - f, familyPhoto, 'Some promises are|meant to be kept.|Others teach us|how to let go.'); } };
SH.home_song = (t, d, S) => { showSet('flat'); flatMood('family'); const em = {P: EMMA2, x: -0.5, z: 0.8, ry: Math.PI, sit: true, sitH: 0.5}, m = {P: MICHAEL, x: 0.5, z: 0.8, ry: Math.PI, sit: true, sitH: 0.5};
  actor(em, t, S, {worry: 0.4, smile: t > 3, armR: 0.3}); actor(m, t, S, {smile: true, armL: 0.3}); pose(LILY, {t, x: 1.6, z: -1.6, ry: 0.6, sit: true, sitH: 0.05, smile: true});
  if (t < S.lines[2].s) { em.ry = face(-0.5, 0.8, 0.5, 0.8) * 0 + Math.PI; closeOn(curSpk(S, t) === 'M' ? m : em, t, curSpk(S, t) === 'M' ? 0.6 : -0.6, 3.6, 40); }
  else camMove(P(0, 1.8, -1.6), P(0, 2.4, -2.9), P(0, 1.4, 0.8), P(0, 1.3, 0.8), ease((t - S.lines[2].s) / (d - S.lines[2].s)), 46); };
