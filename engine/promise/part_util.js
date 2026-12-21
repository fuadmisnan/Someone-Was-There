// ================= shots: utils =================
const P = V;
const SH = {};
let ACTIVE = null;
const talk = (S, t, ...who) => S.lines.some(l => who.includes(l.spk) && t >= l.s && t <= l.e);
const curSpk = (S, t) => { const l = S.lines.find(l => t >= l.s - 0.15 && t <= l.e + 0.35); return l ? l.spk : null; };
const SPK = {D: DANIEL, E: EMMA, M: MICHAEL, L: LILY, SK: SHOPK, NB: NEIGH};
const ALIAS = new Map([[DANIEL2, 'D'], [EMMA2, 'E'], [DOCTOR, 'M']]);
const keyOf = P => Object.keys(SPK).find(k => SPK[k] === P) || ALIAS.get(P);
const face = (fx, fz, tx, tz) => Math.atan2(tx - fx, tz - fz);
function headY(sp) { return (sp.y || 0) + (sp.sit ? (sp.sitH || 0.55) + 1.55 : 2.5) * (sp.P.opt.scale || 1); }
function conv2(S, t, d, a, b, wide) {
  const who = curSpk(S, t); const [A, Bb] = who && SPK[who] === b.P ? [b, a] : who && SPK[who] === a.P ? [a, b] : [null, null];
  if (!A) { camMove(wide[0], wide[1], wide[2], wide[3], ease(t / d), wide[4] || 40); return; }
  const dx = Bb.x - A.x, dz = Bb.z - A.z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
  const side = A === a ? 1 : -1, rx = -uz * side, rz = ux * side, drift = (t % 30) * 0.004;
  let vx = ux * 0.75 + rx * 0.66, vz = uz * 0.75 + rz * 0.66; const n = Math.hypot(vx, vz); vx /= n; vz /= n; const D = LAND ? 3.4 : 4.4;
  cam.position.set(A.x + vx * D, headY(A) + 0.15, A.z + vz * D + drift); cam.lookAt(A.x, headY(A) - (LAND ? 0.3 : 0.55), A.z); cam.fov = 40; cam.updateProjectionMatrix();
}
function actor(sp, t, S, extra = {}) { const k = keyOf(sp.P); pose(sp.P, {t, x: sp.x, y: sp.y || 0, z: sp.z, ry: sp.ry, sit: sp.sit, sitH: sp.sitH, bob: true, blinks: [1.7, 4.3, 7.9, 11.2], talk: k ? talk(S, t, k) || (k === 'C' && false) : false, ...extra}); }
function closeOn(sp, t, side = 1, dist = 4.3, fov = 40) { const ry = sp.ry + 0.55 * side; const fx = Math.sin(ry), fz = Math.cos(ry); const y = headY(sp);
  cam.position.set(sp.x + fx * dist, y + 0.15, sp.z + fz * dist + (t % 30) * 0.004); cam.lookAt(sp.x, y - (LAND ? 0.3 : 0.55), sp.z); cam.fov = fov; cam.updateProjectionMatrix(); }
function conv3(S, t, d, a, b, wide, sa = 1, sb = -1) { const who = curSpk(S, t);
  if (who && keyOf(a.P) === who) closeOn(a, t, sa); else if (who && keyOf(b.P) === who) closeOn(b, t, sb); else camMove(wide[0], wide[1], wide[2], wide[3], ease(t / d), wide[4] || 40); }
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
