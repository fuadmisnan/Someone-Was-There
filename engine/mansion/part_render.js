// ---------- main render entry
function drawCaption(text, quote, a, s) {
  if (a <= 0) return;
  o.save(); o.globalAlpha = a; o.translate(W / 2, LAND ? H * 0.86 : 1330); o.scale(s, s);
  o.font = LAND ? 'bold 54px Poppins' : 'bold 62px Poppins'; o.textAlign = 'center'; o.lineJoin = 'round'; o.textBaseline = 'middle';
  const words = (quote ? '"' + text + '"' : text).split(' '); const lines = []; let cur = '';
  for (const w of words) { const tt = cur ? cur + ' ' + w : w; if (o.measureText(tt).width > (LAND ? 1500 : 920) && cur) { lines.push(cur); cur = w; } else cur = tt; }
  lines.push(cur);
  lines.forEach((ln, i) => { const y = (i - (lines.length - 1) / 2) * (LAND ? 66 : 76); o.lineWidth = 14; o.strokeStyle = '#0b0910'; o.strokeText(ln, 0, y); o.fillStyle = quote ? '#ffe28a' : '#ffffff'; o.fillText(ln, 0, y); });
  o.restore();
}
let TL = null;
window.setTimeline = tl => { TL = tl; };
window.renderAt = function (T, opts = {}) {
  let S = TL.shots.find(s => T >= s.start && T < s.start + s.dur) || TL.shots[TL.shots.length - 1];
  const t = T - S.start;
  ACTIVE = {draw2d: null, post: null, ovl: false, filter: 'none'};
  PEOPLE.forEach(p => p.g.visible = false); glowW.intensity = 0;
  (SH[S.shot] || SH.fifth)(t, S.dur, S);
  scene.background = new THREE.Color(BGC[Object.keys(SETS).find(k => SETS[k].visible)] || '#000');
  R.render(scene, cam);
  o.clearRect(0, 0, W, H); o.filter = ACTIVE.filter; o.drawImage(R.domElement, 0, 0); o.filter = 'none';
  if (ACTIVE.post) ACTIVE.post(t);
  if (ACTIVE.draw2d) {
    if (LAND && ACTIVE.ovl) { ovx.clearRect(0, 0, OW, OH); o = ovx; ACTIVE.draw2d(t, S.dur, S); o = oMain; const sc = H / OH * 1.6; oMain.drawImage(ovc, (W - OW * sc) / 2, (H - OH * sc) / 2, OW * sc, OH * sc); }
    else ACTIVE.draw2d(t, S.dur, S);
  }
  const g = o.createRadialGradient(W / 2, H / 2, 420, W / 2, H / 2, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(6,4,14,0.6)'); o.fillStyle = g; o.fillRect(0, 0, W, H);
  if (!opts.noCaps) for (const sh_ of TL.shots) for (const [cs, ce, txt, q] of sh_.caps) if (T >= cs && T <= ce) drawCaption(txt, q, Math.min(1, (T - cs) / 0.12, (ce - T) / 0.12), 0.88 + 0.12 * Math.min(1, (T - cs) / 0.18));
  // shot-boundary dip
  const ds = Math.min(t, S.dur - t); if (ds < 0.12 && S !== TL.shots[0]) { o.fillStyle = `rgba(0,0,0,${(1 - ds / 0.12) * 0.7})`; o.fillRect(0, 0, W, H); }
  if (T < 0.4) { o.fillStyle = `rgba(0,0,0,${1 - T / 0.4})`; o.fillRect(0, 0, W, H); }
  if (opts.thumb) (LAND ? thumbLand : opts_thumb)(opts.thumb);
  if (opts.green) return null;
  return out.toDataURL('image/jpeg', 0.9);
};
function thumbLand(th) {
  const g = o.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(0,0,0,0.85)'); g.addColorStop(0.55, 'rgba(0,0,0,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  o.fillStyle = g; o.fillRect(0, 0, W, H);
  o.textAlign = 'left'; o.textBaseline = 'middle'; o.lineJoin = 'round';
  o.font = '800 46px Montserrat, Poppins'; o.fillStyle = 'rgba(235,230,255,0.9)'; o.fillText('SOMEONE WAS THERE', 90, 110);
  const lines = th.title.split('|'); o.font = '900 132px Montserrat, Poppins';
  lines.forEach((l, i) => { const y = 380 + i * 150; o.lineWidth = 22; o.strokeStyle = '#0a0810'; o.strokeText(l, 90, y); o.fillStyle = i === lines.length - 1 ? th.color : '#ffffff'; o.fillText(l, 90, y); });
  o.fillStyle = th.color; rr(90, 860, 470, 100, 50); o.fill(); o.fillStyle = '#0a0810'; o.font = '800 52px Montserrat, Poppins'; o.textAlign = 'center'; o.fillText(th.part, 325, 912);
}
function opts_thumb(th) {
  // dark grade + big hook text + part label
  const g = o.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(0.35, 'rgba(0,0,0,0)'); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.7)');
  o.fillStyle = g; o.fillRect(0, 0, W, H);
  o.textAlign = 'center'; o.textBaseline = 'middle'; o.lineJoin = 'round';
  o.font = '800 64px Montserrat, Poppins'; o.fillStyle = '#ffffff'; o.fillText('SOMEONE WAS THERE', W / 2, 150);
  const lines = th.title.split('|');
  o.font = '900 118px Montserrat, Poppins';
  lines.forEach((l, i) => { const y = 1440 + i * 132; o.lineWidth = 22; o.strokeStyle = '#0a0810'; o.strokeText(l, W / 2, y); o.fillStyle = i === lines.length - 1 ? th.color : '#ffffff'; o.fillText(l, W / 2, y); });
  o.fillStyle = th.color; rr(W / 2 - 170, 1740, 340, 96, 48); o.fill(); o.fillStyle = '#0a0810'; o.font = '800 56px Montserrat, Poppins'; o.fillText(th.part, W / 2, 1790);
}
const THUMBL = new THREE.Group(); THUMBL.visible = false; scene.add(THUMBL);
THUMBL.add(new THREE.HemisphereLight('#ffffff', '#806060', 1.4));
{ const k = new THREE.DirectionalLight('#fff1e0', 2.2); k.position.set(2, 4, 5); THUMBL.add(k); const rim = new THREE.DirectionalLight('#9fd8ff', 1.6); rim.position.set(-3, 3, -4); THUMBL.add(rim); }
window.renderChar = function (who, s, camP, lookP, fov) {
  for (const k in SETS) SETS[k].visible = false; THUMBL.visible = true;
  PEOPLE.forEach(p => p.g.visible = false); glowW.intensity = 0; camFill.intensity = 0;
  const map = {CARTER, RICHARD, EMILY, MARGARET, THOMAS, DANIEL, FIFTH, VICTORIA};
  for (const [name, st] of Object.entries(s)) pose(map[name], st);
  scene.background = new THREE.Color('#00ff00');
  cam.position.set(...camP); cam.lookAt(...lookP); cam.fov = fov; cam.updateProjectionMatrix();
  R.render(scene, cam); THUMBL.visible = false; camFill.intensity = 3.0;
  return R.domElement.toDataURL('image/png');
};
window.READY = true;
</script>
</body></html>
