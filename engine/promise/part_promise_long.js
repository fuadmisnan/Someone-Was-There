
// ================= LONG VIDEO (16:9, new staging) =================
function cardText(S, t, kind) {
  ACTIVE.draw2d = (tt, dd, SS) => { const a = Math.min(1, ease(tt / 0.5), (dd - tt) / 0.4); if (a <= 0) return;
    dim(0.5 * a); const p = SS.card.split('|'); const u = LAND ? 1 : 0.8, cy = LAND ? H * 0.44 : 860;
    o.save(); o.globalAlpha = a; o.textAlign = 'center';
    if (kind === 'chap') { o.font = `700 ${46 * u}px Poppins`; o.fillStyle = '#ffb3c8'; o.fillText(p[0], W / 2, cy - 70 * u); o.fillRect(W / 2 - 90 * u, cy - 40 * u, 180 * u, 5 * u);
      o.font = `800 ${100 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(255,140,180,0.8)'; o.shadowBlur = 40; o.fillText(p[1], W / 2, cy + 70 * u); }
    else { o.font = `600 ${44 * u}px Poppins`; o.fillStyle = 'rgba(255,245,230,0.9)'; o.fillText('SOMEONE WAS THERE  PRESENTS', W / 2, cy - 150 * u);
      o.font = `800 ${120 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(255,140,180,0.8)'; o.shadowBlur = 50; o.fillText(p[0], W / 2, cy); o.fillStyle = '#ffd23f'; o.fillText(p[1], W / 2, cy + 135 * u); }
    o.restore(); }; }
const CHAPV = {
  bookshop: () => { showSet('bookshop'); return [P(-3.4, 2.6, 3.2), P(-2.6, 2.5, 2.8), P(1, 1.4, -3.5), P(1, 1.4, -3.5)]; },
  station: () => { showSet('station'); return [P(-10, 2.4, 2.5), P(-7, 2.2, 2.0), P(4, 1.6, -3.9), P(4, 1.6, -3.9)]; },
  apt: () => { showSet('flat'); flatMood('emma'); return [P(-2.6, 2.4, 2.8), P(-2.0, 2.2, 2.4), P(2.4, 1.8, -3.4), P(2.4, 1.8, -3.4)]; },
  hospital: () => { showSet('hospital'); return [P(-3.2, 2.5, 2.4), P(-2.8, 2.4, 2.0), P(1.6, 1.4, -3.2), P(1.6, 1.4, -3.2)]; },
  studio: () => { showSet('studio'); return [P(2.6, 2.4, 2.6), P(2.2, 2.3, 2.2), P(0, 1.4, -3), P(0, 1.4, -3)]; },
  street: () => { showSet('street'); return [P(-8, 2.4, 4), P(-5, 2.4, 4), P(0, 2.4, -7), P(0, 2.4, -7)]; },
  cafe: () => { showSet('cafe'); return [P(3.4, 2.6, 3.2), P(2.8, 2.5, 2.8), P(-1.2, 1.6, -3.8), P(-1.2, 1.6, -3.8)]; },
  stage: () => { showSet('stage'); return [P(0, 3, 9), P(0, 2.8, 7), P(0.3, 1.6, -2), P(0.3, 1.6, -2)]; },
};
for (const k in CHAPV) SH['Lchap_' + k] = (t, d, S) => { const [a, b, c, e] = CHAPV[k](); camMove(a, b, c, e, ease(t / d), 46); cardText(S, t, 'chap'); };

SH.L_cold = (t, d, S) => { showSet('station'); const k = Math.min(1, Math.max(0, (t - 7) / 6)); STN.train.position.x = lerp(0, 40, k * k);
  pose(EMMA, {t, x: -1.0, z: 0.0, ry: face(-1, 0, 1, -1.6), worry: 0.9}); pose(DANIEL, {t, x: 1.0, z: -1.2, ry: face(1, -1.2, -1, 0), worry: 0.6, vis: t < 6});
  if (t < 6) closeOn({P: DANIEL, x: 1.0, z: -1.2, ry: face(1, -1.2, -1, 0)}, t, 1.5, 3.8, 40); else camMove(P(-6, 1.8, 6), P(-3, 2.6, 8), P(0, 1.4, -1), P(0, 1.6, -2), ease((t - 6) / 9), 40); };
SH.Ltitle = (t, d, S) => { showSet('river'); camMove(P(0, 1.6, 6), P(0, 1.8, 4), P(10, 6, -45), P(10, 7, -45), ease(t / d), 44); cardText(S, t, 'title'); };
SH.L_shop = (t, d, S) => { showSet('bookshop'); const em = {P: EMMA, x: 2.6, z: -2.3, ry: 0}, dn = {P: DANIEL, x: 1.2, z: -0.6, ry: face(1.2, -0.6, 2.6, -2.3)};
  if (t < S.lines[1].s) { pose(EMMA, {t, x: -2.6, z: -2.0, ry: Math.PI, armR: 0.9, smile: true}); camMove(P(-0.6, 2.2, 1.2), P(-1.0, 2.1, 0.4), P(-2.6, 1.8, -3.4), P(-2.4, 1.8, -2.4), ease(t / S.lines[1].s), 42); LBL_(t, [[2, 'LONDON · 10 YEARS AGO'], [fr(S, 0, 0.3), 'EMMA WILLIAMS']]); return; }
  if (t < S.lines[2].s - 0.2) { const k = Math.min(1, (t - S.lines[1].s) / 3); pose(DANIEL, {t: t * 1.1, x: 1.2, z: lerp(3.2, -0.6, k), ry: k < 1 ? Math.PI : dn.ry, walk: k < 1 ? 1 : 0}); pose(EMMA, {t, x: em.x, z: em.z, ry: em.ry, smile: true});
    camMove(P(4.0, 2.4, 2.0), P(3.6, 2.3, 1.2), P(1.2, 1.6, 0.8), P(1.6, 1.6, -1.2), ease((t - S.lines[1].s) / 5), 46); LBL_(t, [[S.lines[1].s + 1, 'DANIEL CARTER · MUSICIAN']]); return; }
  actor(em, t, S, {smile: true}); actor(dn, t, S, {smile: true}); conv3(S, t, d, dn, em, [P(4, 2.4, 1.6), P(4, 2.4, 1.6), P(1.8, 1.6, -1.4), P(1.8, 1.6, -1.4), 44], 1.5, -1.5); };
SH.L_river = (t, d, S) => { showSet('river'); const k = Math.min(1, t / 8);
  const dn = {P: DANIEL, x: lerp(-8, 1.0, k), z: 0.6, ry: k < 1 ? Math.PI / 2 : face(1, 0.6, -1, 0.6)}, em = {P: EMMA, x: lerp(-9, -1.0, k), z: 0.6, ry: k < 1 ? Math.PI / 2 : face(-1, 0.6, 1, 0.6)};
  actor(dn, t, S, {walk: k < 1 ? 1 : 0, smile: true, armL: 0.3}); actor(em, t, S, {walk: k < 1 ? 1 : 0, smile: true, armR: 0.3});
  if (t < 8) camMove(P(-12, 2.6, 4), P(-2, 2.4, 6), P(-8, 1.4, 0.6), P(0, 1.6, 0.6), ease(t / 8), 44); else closeOn(curSpk(S, t) === 'E' ? em : dn, t, curSpk(S, t) === 'E' ? 1.5 : -1.5, 3.8, 40); };
SH.L_ill = (t, d, S) => { if (t < S.lines[1].s) { showSet('hospital'); pose(MOTHER, {t, x: -1.2, z: -2.1, ry: 0, lying: true, closed: true}); pose(DANIEL, {t, x: 0.4, z: -0.6, ry: face(0.4, -0.6, -1.2, -1.2), worry: 1}); camMove(P(-3.2, 2.5, 1.8), P(-2.8, 2.4, 1.4), P(-1.0, 1.0, -1.8), P(0.4, 1.8, -0.6), ease(t / S.lines[1].s), 44); LBL_(t, [[1, 'HIS FATHER']]); }
  else { showSet('flat'); flatMood('daniel'); FLAT.suit.visible = false; pose(DANIEL, {t, x: 0, z: 0.8, ry: Math.PI, sit: true, sitH: 0.5, phoneR: true, worry: 0.8}); closeOn({P: DANIEL, x: 0, z: 0.8, ry: Math.PI, sit: true, sitH: 0.5}, t, 0.8, 3.8, 40); LBL_(t, [[S.lines[1].s + 1, 'A JOB OVERSEAS']]); } };
SH.L_station = (t, d, S) => { showSet('station'); const dn = {P: DANIEL, x: 1.0, z: -1.2, ry: face(1, -1.2, -1, 0)}, em = {P: EMMA, x: -1.0, z: 0.0, ry: face(-1, 0, 1, -1.2)};
  actor(dn, t, S, {worry: 0.7}); actor(em, t, S, {worry: 1, armR: inL(S, t, 4) ? 0.8 : 0});
  if (inL(S, t, 5)) { const f = S.lines[5].s; camMove(P(0, 1.8, 1.2), P(0, 1.8, 1.2), P(0, 1.5, -0.6), P(0, 1.5, -0.6), 0, 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => necklace2d(tt - f); }
  else conv3(S, t, d, em, dn, [P(-4, 2.4, 3), P(-4, 2.4, 3), P(0, 1.6, -0.6), P(0, 1.6, -0.6), 44], -1.5, 1.5); };
SH.L_train = (t, d, S) => { showSet('station'); STN.train.position.x = lerp(0, 30, ease(t / d)); pose(EMMA, {t, x: -1.0, z: 0.0, ry: face(-1, 0, 4, -3.9), worry: 1, armR: 0.9}); camMove(P(-4, 1.6, 2.2), P(-4.4, 1.6, 2.4), P(-1, 2.2, 0), P(-1, 2.2, 0), ease(t / d), 34); };
SH.L_calls = (t, d, S) => { showSet('flat'); flatMood('emma'); const em = {P: EMMA, x: 0, z: 0.8, ry: Math.PI, sit: true, sitH: 0.5}; actor(em, t, S, {phoneR: true, smile: t < S.lines[0].e * 0.5, worry: t > S.lines[1].s ? 0.9 : 0.2});
  if (t < S.lines[1].s) { camMove(P(2.4, 2.2, -1.6), P(2.0, 2.0, -1.2), P(0, 1.6, 0.8), P(0, 1.7, 0.8), ease(t / S.lines[1].s), 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phone2d(tt, 'Daniel ♥', t < S.lines[0].e * 0.5 ? 'calling…' : 'missed call', t < S.lines[0].e * 0.5); }
  else { closeOn(em, t, -0.8, 3.8, 40); const f = S.lines[1].s + 0.3; ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phoneMsg(tt - f, tt > S.lines[2].s - 0.3); } };
SH.L_silence = (t, d, S) => { showSet('flat'); flatMood('emma'); pose(EMMA, {t, x: 2.4, z: -2.6, ry: Math.PI, worry: 0.9, bob: true}); FLAT.lamp.intensity = 6;
  camMove(P(0.2, 2.0, -1.2), P(0.6, 2.0, -1.8), P(2.4, 2.0, -2.6), P(2.4, 2.0, -2.6), ease(t / d), 40); LBL_(t, [[fr(S, 0, 0.5), 'DAYS. WEEKS. MONTHS.'], [S.lines[1].s, 'NUMBER NOT IN SERVICE']]); };
SH.L_hospital = (t, d, S) => { showSet('hospital'); pose(MOTHER, {t, x: -1.2, z: -2.1, ry: 0, lying: true, closed: true});
  const em = {P: EMMA, x: 0.4, z: 0.2, ry: face(0.4, 0.2, 1.6, -1.6), sit: true, sitH: 0.5}, m = {P: DOCTOR, x: 1.6, z: -1.6, ry: face(1.6, -1.6, 0.4, 0.2)};
  actor(em, t, S, {worry: 1}); actor(m, t, S, {armR: t > S.lines[1].s && t < S.lines[2].s ? 0.6 : 0});
  if (t < S.lines[1].s) { camMove(P(-3.2, 2.5, 1.8), P(-2.6, 2.4, 1.0), P(-1.0, 1.0, -1.8), P(1.6, 1.8, -1.6), ease(t / S.lines[1].s), 44); LBL_(t, [[fr(S, 0, 0.6), 'DR. MICHAEL ANDERSON']]); }
  else if (t < S.lines[2].s - 0.2) camMove(P(-2.4, 2.4, -0.2), P(-2.2, 2.3, 0.2), P(1.0, 1.6, -0.8), P(1.0, 1.6, -0.8), ease((t - S.lines[1].s) / 8), 42);
  else conv3(S, t, d, m, em, [P(3, 2.4, 2), P(3, 2.4, 2), P(0.9, 1.6, -0.6), P(0.9, 1.6, -0.6), 44], 1.4, -1.4); };
SH.L_wedding = (t, d, S) => { showSet('wedding'); pose(EMMA2, {t, x: -0.5, z: -2.0, ry: Math.PI / 2 - 0.3, smile: true}); pose(MICHAEL, {t, x: 0.5, z: -2.0, ry: -Math.PI / 2 + 0.3, smile: true});
  pose(LILY, {t, x: 0.2, z: -0.6, ry: Math.PI, smile: true, vis: t > fr(S, 0, 0.75)}); camMove(P(-4, 1.6, 6), P(0, 1.8, 3.6), P(0, 1.4, -2), P(0, 1.4, -1.6), ease(t / d), 44); LBL_(t, [[fr(S, 0, 0.78), 'LILY']]); };
SH.L_overseas = (t, d, S) => { showSet('studio'); pose(DANIEL, {t, x: 0, z: -1.4, ry: Math.PI, sit: true, sitH: 0.55, worry: 1, hp: 0.4, armR: t > S.lines[1].s ? 0.8 : 0, bob: true});
  if (t < S.lines[2].s - 0.2) camMove(P(2.6, 2.4, 1.6), P(2.0, 2.2, 0.8), P(0, 1.6, -2.2), P(0, 1.6, -1.6), ease(t / S.lines[2].s), 44);
  else { camMove(P(-2.0, 2.1, -3.0), P(-1.6, 2.0, -3.1), P(0, 1.8, -1.4), P(0, 1.8, -1.4), 0, 42); const f = S.lines[2].s - 0.3; ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => envelope2d(tt - f, 0.5); }
  if (t < S.lines[2].s - 0.2) LBL_(t, [[fr(S, 0, 0.3), 'HIS FATHER DIED'], [fr(S, 0, 0.65), 'THE COMPANY COLLAPSED'], [S.lines[1].s + 2, 'HUNDREDS OF LETTERS']]); };
SH.L_return = (t, d, S) => { if (t < S.lines[1].s - 0.2) { showSet('street'); const k = Math.min(1, t / 7); pose(DANIEL2, {t: t * 1.1, x: lerp(10, -10, k), z: -3.2, ry: -Math.PI / 2, walk: 1}); camMove(P(8, 1.8, 2), P(-6, 1.8, 2), P(6, 1.6, -3.2), P(-10, 1.6, -3.2), k, 44); LBL_(t, [[1, '10 YEARS LATER'], [fr(S, 0, 0.5), 'A SUCCESSFUL PRODUCER']]); return; }
  showSet('bookshop'); const sk = {P: SHOPK, x: 2.6, z: -2.3, ry: face(2.6, -2.3, 1.0, -0.4)}, dn = {P: DANIEL2, x: 1.0, z: -0.4, ry: face(1.0, -0.4, 2.6, -2.3)}; actor(sk, t, S); actor(dn, t, S, {worry: t > S.lines[2].s + 3 ? 1 : 0.3});
  conv3(S, t, d, dn, sk, [P(4, 2.4, 1.6), P(4, 2.4, 1.6), P(1.8, 1.6, -1.4), P(1.8, 1.6, -1.4), 44], -1.5, 1.5); };
SH.L_street = (t, d, S) => { showSet('street'); const p = STREET_P(); const k = Math.min(1, t / 6);
  if (t < S.lines[1].s - 0.2) { pose(EMMA2, {t: t * 1.1, x: lerp(-8, -0.6, k), z: -3.6, ry: Math.PI / 2, walk: k < 1 ? 1 : 0}); pose(LILY, {t: t * 1.1, x: lerp(-8.5, -1.1, k), z: -3.0, ry: Math.PI / 2, walk: k < 1 ? 1 : 0}); pose(DANIEL2, {t, x: 1.4, z: 1.4, ry: face(1.4, 1.4, -0.6, -3.6), worry: 0.6});
    camMove(P(3.2, 2.0, 3.6), P(2.8, 2.0, 3.2), P(-6, 1.4, -3.6), P(-0.6, 1.6, -3.6), ease(t / 6), 40); return; }
  p.dn.z = -2.0; p.dn.ry = face(1.4, -2.0, -0.6, -3.6); actor(p.em, t, S, {worry: 0.9, armL: 0.3}); actor(p.ly, t, S, {armR: 0.4}); actor(p.dn, t, S, {worry: 0.8});
  if (inL(S, t, 3)) camMove(P(-2.4, 1.4, -0.4), P(-2.4, 1.3, -0.4), P(-1.1, 1.3, -3), P(-1.1, 1.3, -3), 0, 40);
  else if (inL(S, t, 5)) closeOn(p.dn, t, 1.5, 3.6, 40); else conv3(S, t, d, p.dn, p.em, [P(0, 2.4, 2), P(0, 2.4, 2), P(0.4, 1.8, -3), P(0.4, 1.8, -3), 44], 1.6, -1.6); };
SH.L_late = (t, d, S) => { showSet('street'); const p = STREET_P(); p.dn.z = -2.0; p.dn.ry = face(1.4, -2.0, -0.6, -3.6); actor(p.em, t, S, {worry: 1}); actor(p.dn, t, S, {worry: 0.9}); pose(LILY, {t, x: -1.4, z: -4.2, ry: 0.6});
  conv3(S, t, d, p.dn, p.em, [P(0, 2.4, 2), P(0, 2.4, 2), P(0.4, 1.8, -3), P(0.4, 1.8, -3), 44], 1.6, -1.6); };
SH.L_car = (t, d, S) => { showSet('street'); const p = STREET_P(); p.dn.z = -2.0; STR.car.position.set(2.6, 0, -0.2); const m = {P: MICHAEL, x: 1.4, z: -0.8, ry: face(1.4, -0.8, -0.6, -3.6)};
  actor(m, t, S); actor(p.em, t, S, {worry: 1}); actor(p.dn, t, S, {worry: 1}); pose(LILY, {t, x: -1.1, z: -3.0, ry: Math.PI / 2});
  if (inL(S, t, 1) || inL(S, t, 2) || inL(S, t, 3)) { m.ry = face(1.4, -0.8, 1.4, -2.0); actor(m, t, S); }
  if (inL(S, t, 2)) closeOn(p.dn, t, -1.5, 3.4, 40); else if (curSpk(S, t) === 'M') closeOn(m, t, 1.6, 3.6, 40); else closeOn(p.em, t, 1.6, 3.8, 40); LBL_(t, [[fr(S, 3, 0.5), 'EMMA\'S HUSBAND']]); };
SH.L_suitcase = (t, d, S) => { showSet('flat'); flatMood('daniel'); FLAT.lamp.intensity = 10; pose(DANIEL2, {t, x: -1.8, z: 1.6, ry: Math.PI, hp: 0.5, armR: 0.9, worry: 0.8, bob: true});
  if (t < S.lines[1].s) { camMove(P(-4, 2.6, -1), P(-3.2, 2.4, -0.6), P(-1.8, 0.3, 0.6), P(-1.8, 0.3, 0.6), ease(t / 4), 42); const f = fr(S, 0, 0.6); if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => envelope2d(tt - f, fr(S, 0, 0.88) - f); } }
  else { pose(DANIEL2, {t, x: 0, z: 0.8, ry: Math.PI, sit: true, sitH: 0.5, armR: 0.8, armL: 0.8, worry: 0.9}); camMove(P(1.6, 1.9, -1.0), P(1.4, 1.8, -0.8), P(0, 1.7, 0.8), P(0, 1.7, 0.8), 0, 40);
    LBL_(t, [[fr(S, 1, 0.3), 'AN OLD NEWS ARTICLE'], [fr(S, 1, 0.8), 'EMMA... WITH MICHAEL']]); } };
SH.L_neigh = (t, d, S) => { showSet('street'); STR.car.visible = false; const nb = {P: NEIGH, x: -6.4, z: -4.4, ry: face(-6.4, -4.4, -5.0, -2.4)}, dn = {P: DANIEL2, x: -5.0, z: -2.4, ry: face(-5, -2.4, -6.4, -4.4)};
  actor(nb, t, S); actor(dn, t, S, {worry: 0.7}); closeOn(nb, t, t > 7 ? -1.5 : 1.5, 3.8, 40); LBL_(t, [[fr(S, 0, 0.3), 'EMMA\'S OLD STREET'], [fr(S, 0, 0.85), 'MICHAEL?']]); };
SH.L_shopclue = (t, d, S) => { showSet('bookshop'); const sk = {P: SHOPK, x: 2.6, z: -2.3, ry: face(2.6, -2.3, 1.0, -0.4)}, dn = {P: DANIEL2, x: 1.0, z: -0.4, ry: face(1.0, -0.4, 2.6, -2.3)};
  actor(sk, t, S); actor(dn, t, S, {worry: t > S.lines[2].s ? 1 : 0.5});
  if (t < S.lines[2].s - 0.2) conv3(S, t, d, dn, sk, [P(4, 2.4, 1.6), P(4, 2.4, 1.6), P(1.8, 1.6, -1.4), P(1.8, 1.6, -1.4), 44], -1.5, 1.5);
  else { camMove(P(-0.2, 2.0, 1.4), P(0.2, 1.9, 0.8), P(1.0, 2.1, -0.4), P(1.0, 2.1, -0.4), ease((t - S.lines[2].s) / 4), 36); LBL_(t, [[S.lines[2].s, 'DID MICHAEL KNOW?']]); } };
SH.L_call = (t, d, S) => { showSet('flat'); flatMood('daniel'); FLAT.suit.visible = false; const dn = {P: DANIEL2, x: 0, z: 0.8, ry: Math.PI, sit: true, sitH: 0.5}; pose(DANIEL2, {t, x: 0, z: 0.8, ry: Math.PI, sit: true, sitH: 0.5, phoneR: t > 2.5, worry: 0.7});
  closeOn(dn, t, 0.8, 3.8, 40); if (t < 2.5) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => phone2d(tt, 'Emma', 'incoming call', true); } LBL_(t, [[0.4, 'ONE WEEK LATER']]); };
SH.L_box = (t, d, S) => { showSet('cafe'); const p = CAF_P(); actor(p.em, t, S, {worry: 0.9, armR: 0.5}); actor(p.dn, t, S, {worry: 0.7});
  if (t < S.lines[1].s - 0.2) { const k = Math.min(1, t / 4); camMove(P(-1.2, 2.4, 3.6), P(0.4, 2.0, 0.4), P(-1.2, 1.6, -3.8), P(0, 1.1, -1.4), ease(k), 44); LBL_(t, [[2, 'THE RIVERSIDE CAFÉ'], [fr(S, 0, 0.82), 'HIS HANDWRITING']]); }
  else closeOn(p.em, t, -1.3, 3.6, 40); };
SH.L_mother = (t, d, S) => { showSet('cafe'); const p = CAF_P(); actor(p.em, t, S, {worry: 1, armR: 0.6}); actor(p.dn, t, S, {worry: 1});
  if (t < S.lines[1].s) closeOn(p.dn, t, 1.3, 3.6, 40); else if (t < S.lines[2].s) closeOn(p.em, t, -1.3, 3.6, 40); else closeOn(p.dn, t, 1.3, 3.6, 40);
  const L = ['My dear Emma,', 'if you ever find these,', 'please forgive me.', 'Daniel wrote every month.', 'I hid every one.', 'The photo, the message', 'that he\'d moved on —', 'that was me.', 'I was dying. I couldn\'t', 'leave you waiting.', 'Michael never knew.', '              — Mum'];
  ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => { if (tt > 0.2 && tt < 4.5 || tt > S.lines[2].s + 1) letter2d(tt - 0.2, L, Math.min(12, 1 + Math.floor(tt / d * 13))); }; };
SH.L_truth = (t, d, S) => { showSet('cafe'); CAF.box.visible = true; const p = CAF_P(); actor(p.em, t, S, {worry: 1}); actor(p.dn, t, S, {worry: 0.9});
  conv3(S, t, d, p.dn, p.em, [P(0, 2.4, 1.6), P(0, 2.4, 1.6), P(0, 1.5, -1.4), P(0, 1.5, -1.4), 44], 1.3, -1.3); };
SH.L_love = (t, d, S) => { showSet('cafe'); CAF.box.visible = false; const p = CAF_P(); actor(p.em, t, S, {worry: 1}); actor(p.dn, t, S, {worry: 0.8});
  if (t < S.lines[2].s - 0.2) conv3(S, t, d, p.dn, p.em, [P(0, 2.4, 1.6), P(0, 2.4, 1.6), P(0, 1.5, -1.4), P(0, 1.5, -1.4), 44], 1.3, -1.3);
  else camMove(P(-1.2, 1.8, -3.6), P(-0.6, 2.2, -3.6), P(0, 1.4, -1.4), P(0, 1.6, 1.4), ease((t - S.lines[2].s) / 7), 44); };
SH.L_necklace = (t, d, S) => { showSet('cafe'); const p = CAF_P(); const up = t > S.lines[3].s; if (up) { p.em = {P: EMMA2, x: lerp(-1.2, -2.6, Math.min(1, (t - S.lines[3].s) / 3)), z: -0.4, ry: face(-1.2, -0.4, 0.9, -1.4)}; }
  actor(p.em, t, S, {worry: 0.9, armR: inL(S, t, 0) ? 0.8 : 0}); actor(p.dn, t, S, {worry: 0.8});
  if (t < S.lines[1].s) { const f = 0.6; closeOn({P: EMMA2, x: -0.9, z: -1.4, ry: Math.PI / 2, sit: true, sitH: 0.55}, t, -1.3, 3.6, 40); ACTIVE.ovl = true; ACTIVE.draw2d = (tt) => necklace2d(tt - f); }
  else if (t < S.lines[5].s - 0.2) conv3(S, t, d, p.dn, p.em, [P(0, 2.4, 1.6), P(0, 2.4, 1.6), P(0, 1.5, -1.4), P(0, 1.5, -1.4), 44], 1.3, -1.3);
  else camMove(P(2.6, 2.4, 2.4), P(3.0, 2.6, 2.8), P(0.6, 1.4, -1.4), P(0.6, 1.4, -1.4), ease((t - S.lines[5].s) / 3), 44); };
SH.L_song = (t, d, S) => { showSet('stage'); pose(DANIEL2, {t, x: 0.3, y: 0.8, z: -1.3, ry: Math.PI, sit: true, sitH: 0.5, armR: 0.6 + 0.1 * Math.sin(t * 6), armL: 0.6 + 0.1 * Math.sin(t * 6 + 1), bob: true});
  if (t < S.lines[1].s) { camMove(P(0, 2.6, 9), P(4.0, 2.3, 1.0), P(0.3, 1.8, -1.6), P(0.3, 2.2, -1.6), ease(t / S.lines[1].s), 44); LBL_(t, [[2.4, '"THE LAST PROMISE YOU MADE"']]); }
  else { const f = fr(S, 1, 0.45); camMove(P(-3.4, 2.4, 1.2), P(-3.0, 2.4, 1.0), P(0.3, 2.2, -1.6), P(0.3, 2.2, -1.6), 0, 40); if (t > f) { ACTIVE.ovl = true; ACTIVE.draw2d = (tt, dd) => photo2d(tt - f, dd, S, S.lines[2].s - 0.3 - f, familyPhoto, 'Thank you for coming|back. Some promises|are meant to be kept.|Others teach us|how to let go.'); } } };
SH.L_home = (t, d, S) => { showSet('flat'); flatMood('family'); const em = {P: EMMA2, x: -0.5, z: 0.8, ry: Math.PI, sit: true, sitH: 0.5}, m = {P: MICHAEL, x: 0.5, z: 0.8, ry: Math.PI, sit: true, sitH: 0.5};
  actor(em, t, S, {worry: 0.4, smile: t > 5, armR: 0.3}); actor(m, t, S, {smile: true, armL: 0.3}); pose(LILY, {t, x: 1.6, z: -1.6, ry: 0.6, sit: true, sitH: 0.05, smile: true});
  if (t < S.lines[1].s - 0.2) camMove(P(1.8, 1.6, -2.6), P(1.6, 1.4, -2.4), P(1.8, 1.0, -3.0), P(0, 1.6, 0.8), ease(t / S.lines[1].s), 40);
  else if (t < S.lines[3].s) closeOn(curSpk(S, t) === 'M' ? m : em, t, curSpk(S, t) === 'M' ? 1.0 : -1.0, 3.4, 40);
  else camMove(P(0, 1.8, -1.6), P(0, 2.6, -3.2), P(0, 1.4, 0.8), P(0, 1.3, 0.8), ease((t - S.lines[3].s) / (d - S.lines[3].s)), 46); };
