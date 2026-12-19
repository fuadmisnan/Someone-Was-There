function cctvFilter(label, t, zoom) {
  const id = o.getImageData(0, 0, W, H); const dd = id.data;
  for (let i = 0; i < dd.length; i += 4) { let v = dd[i] * 0.3 + dd[i + 1] * 0.59 + dd[i + 2] * 0.11; v = Math.min(255, (v - 20) * 1.35 + (Math.random() - 0.5) * 26); dd[i] = v * 0.92; dd[i + 1] = v; dd[i + 2] = v * 0.94; }
  o.putImageData(id, 0, 0);
  o.fillStyle = 'rgba(0,0,0,0.18)'; for (let y = 0; y < H; y += 6) o.fillRect(0, y, W, 2);
  o.fillStyle = '#ffffff'; o.font = 'bold 44px "DejaVu Sans Mono"'; o.textAlign = 'left';
  const secs = 17 * 60 + Math.floor(t * (zoom ? 1 : 24)); const mm = Math.floor(secs / 60) % 60, ss = secs % 60;
  o.fillText(label, 50, 120); o.fillText(`02:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, 50, 180);
  if (Math.sin(t * 6) > 0) { o.fillStyle = '#ff2a2a'; o.beginPath(); o.arc(W - 120, 110, 18, 0, 7); o.fill(); o.fillStyle = '#fff'; o.fillText('REC', W - 95 + 10, 125); }
  if (zoom) { o.strokeStyle = 'rgba(255,255,255,0.8)'; o.lineWidth = 4; const s = 120; o.strokeRect(W / 2 - s * 2.2, H / 2 - s * 3, s * 4.4, s * 6); o.fillText(`ZOOM x${zoom}`, 50, 240); }
}

