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
function stampTxt(t, txt, col = '#d01828') { if (t < 0) return; const k = Math.min(1, t / 0.25); o.save(); o.translate(OW / 2, 1240); o.rotate(-0.12); o.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); o.globalAlpha = k;
  o.strokeStyle = col; o.lineWidth = 10; o.font = '900 70px Montserrat, Poppins'; o.textAlign = 'center'; const w = o.measureText(txt).width + 60; rr(-w / 2, -70, w, 100, 12); o.stroke(); o.fillStyle = col; o.fillText(txt, 0, 5); o.restore(); }
function cardDraw(tt, SS) { dim(0.4); const parts = SS.card.split('|'); const a = ease(tt / 0.5); const u = LAND ? 0.9 : 1, cy = LAND ? H * 0.40 : 860;
  o.save(); o.globalAlpha = a; o.textAlign = 'center'; o.font = `800 ${96 * u}px Montserrat, Poppins`; o.fillStyle = '#ffffff'; o.shadowColor = 'rgba(255,200,60,0.7)'; o.shadowBlur = 40; o.fillText(parts[0], W / 2, cy); o.shadowBlur = 0;
  o.font = `700 ${70 * u}px Poppins`; o.fillStyle = '#ffd23f'; if (parts[1]) o.fillText(parts[1], W / 2, cy + 120 * u);
  o.font = `600 ${54 * u}px Poppins`; o.fillStyle = '#7fe0d0'; if (parts[2]) o.fillText(parts[2], W / 2, cy + 220 * u);
  o.font = `500 ${40 * u}px Poppins`; o.fillStyle = 'rgba(235,240,255,0.85)'; o.fillText('SOMEONE WAS THERE', W / 2, LAND ? H * 0.86 : 1300); o.restore(); }
