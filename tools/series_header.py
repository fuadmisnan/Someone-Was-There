"""Burn a series header (story title + EPISODE n/N) into the top of a 1080x1920 Short.
Usage: series_header.py IN.mp4 OUT.mp4 "STORY TITLE" N TOTAL [accent_hex]"""
import sys, subprocess, numpy as np, cairocffi as cairo, cv2, os, tempfile
src, dst, title, n, tot = sys.argv[1:6]; acc = sys.argv[6] if len(sys.argv) > 6 else '#ffd23f'
W, H = 1080, 1920
surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); c = cairo.Context(surf)
def rr(x, y, w, h, r): c.new_sub_path(); c.arc(x + w - r, y + r, r, -1.5708, 0); c.arc(x + w - r, y + h - r, r, 0, 1.5708); c.arc(x + r, y + h - r, r, 1.5708, 3.1416); c.arc(x + r, y + r, r, 3.1416, 4.7124); c.close_path()
ac = tuple(int(acc[i:i + 2], 16) / 255 for i in (1, 3, 5))
c.select_font_face('Montserrat', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
T = title.upper(); ep = f'EPISODE {n}/{tot}'
size = 40; c.set_font_size(size)
while c.text_extents(T)[2] > 640 and size > 26: size -= 2; c.set_font_size(size)
tw = c.text_extents(T)[2]; c.set_font_size(32); ew = c.text_extents(ep)[2]
y0, bh = 112, 78; bw = tw + ew + 48 + 44 + 30; bx = (W - bw) / 2
rr(bx, y0, bw, bh, bh / 2); c.set_source_rgba(0.04, 0.03, 0.08, 0.74); c.fill()
c.set_font_size(size); c.set_source_rgb(1, 1, 1); c.move_to(bx + 34, y0 + bh / 2 + size * 0.36); c.show_text(T)
px = bx + 34 + tw + 26; rr(px, y0 + 11, ew + 40, bh - 22, (bh - 22) / 2); c.set_source_rgb(*ac); c.fill()
c.set_font_size(32); c.set_source_rgb(0.05, 0.03, 0.08); c.move_to(px + 20, y0 + bh / 2 + 11.5); c.show_text(ep)
surf.flush(); a = np.frombuffer(surf.get_data(), np.uint8).reshape(H, W, 4)
png = os.path.join(tempfile.gettempdir(), f'hdr_{os.getpid()}.png'); cv2.imwrite(png, a)  # BGRA premultiplied ~ fine for opaque/semi areas
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-i', png, '-filter_complex', '[1:v]format=rgba,unpremultiply=inplace=1[h];[0:v][h]overlay=0:0:format=auto,format=yuv420p',
                '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-c:a', 'copy', '-movflags', '+faststart', dst], check=True)
