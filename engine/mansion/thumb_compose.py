"""Compose a bright thumbnail: Nazarte background + 3D character cutout + title / part / subtitle."""
import sys, cv2, numpy as np, cairocffi as cairo
def compose(bg, cut, out, part, subtitle, accent, title='THE LAST PERSON|WHO SAW HER', W=1080, H=1920, char_h=1150, char_y=None, land=False):
    b = cv2.imread(bg); bh, bw = b.shape[:2]; s = max(W / bw, H / bh)
    b = cv2.resize(b, (int(bw * s), int(bh * s)), interpolation=cv2.INTER_LANCZOS4); y0 = (b.shape[0] - H) // 2; x0 = (b.shape[1] - W) // 2; b = b[y0:y0 + H, x0:x0 + W]
    hsv = cv2.cvtColor(b, cv2.COLOR_BGR2HSV).astype(np.float32); hsv[..., 1] *= 1.12; hsv[..., 2] = np.clip(hsv[..., 2] * 1.05, 0, 255); b = cv2.cvtColor(hsv.clip(0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR)
    c = cv2.imread(cut, cv2.IMREAD_UNCHANGED); ch, cw = c.shape[:2]; k = char_h / ch; c = cv2.resize(c, (int(cw * k), char_h), interpolation=cv2.INTER_AREA)
    cx = (W - c.shape[1]) // 2 + (int(W * 0.18) if land else 0); cy = (H - char_h) if char_y is None else char_y
    # soft glow behind characters
    a = c[..., 3].astype(np.float32) / 255; glow = cv2.GaussianBlur(a, (0, 0), 25)
    roi = b[cy:cy + c.shape[0], max(cx, 0):cx + c.shape[1]].astype(np.float32); gc = glow[:, :roi.shape[1], None]
    col = np.array(accent[::-1], np.float32)
    roi = roi * (1 - gc * 0.55) + col * gc * 0.55
    roi = roi * (1 - a[:, :roi.shape[1], None]) + c[:, :roi.shape[1], :3].astype(np.float32) * a[:, :roi.shape[1], None]
    b[cy:cy + c.shape[0], max(cx, 0):cx + c.shape[1]] = roi.clip(0, 255).astype(np.uint8)
    # text with cairo
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); ctx = cairo.Context(surf)
    rgba = cv2.cvtColor(b, cv2.COLOR_BGR2BGRA); buf = np.frombuffer(surf.get_data(), np.uint8).reshape(H, surf.get_stride()); buf[:, :W * 4] = rgba.reshape(H, W * 4); surf.mark_dirty()
    def text(t, x, y, size, fill, stroke=(0.04, 0.03, 0.08), sw=14, weight=cairo.FONT_WEIGHT_BOLD, align='center', family='Montserrat'):
        ctx.select_font_face(family, cairo.FONT_SLANT_NORMAL, weight); ctx.set_font_size(size)
        xb, yb, tw, th, _, _ = ctx.text_extents(t); px = x - tw / 2 - xb if align == 'center' else x
        ctx.move_to(px, y); ctx.text_path(t); ctx.set_line_join(cairo.LINE_JOIN_ROUND)
        ctx.set_source_rgb(*stroke); ctx.set_line_width(sw); ctx.stroke_preserve(); ctx.set_source_rgb(*fill); ctx.fill()
        return tw
    def pill(x, y, w, h, colr):
        r = h / 2; ctx.new_sub_path(); ctx.arc(x + w - r, y + r, r, -1.57, 1.57); ctx.arc(x + r, y + r, r, 1.57, 4.71); ctx.close_path(); ctx.set_source_rgb(*colr); ctx.fill()
    acc = tuple(v / 255 for v in accent)
    if not land:
        g = cairo.LinearGradient(0, 0, 0, 640); g.add_color_stop_rgba(0, 0, 0, 0, 0.55); g.add_color_stop_rgba(1, 0, 0, 0, 0); ctx.rectangle(0, 0, W, 640); ctx.set_source(g); ctx.fill()
        text('SOMEONE WAS THERE', W / 2, 110, 46, (1, 0.95, 0.85), sw=8)
        for i, l in enumerate(title.split('|')): text(l, W / 2, 245 + i * 118, 108, (1, 1, 1), sw=20)
        pw = 330; pill(W / 2 - pw / 2, 420, pw, 96, acc); text(part, W / 2, 487, 60, (0.05, 0.03, 0.08), stroke=acc, sw=1)
        g = cairo.LinearGradient(0, H - 560, 0, H); g.add_color_stop_rgba(0, 0, 0, 0, 0); g.add_color_stop_rgba(1, 0, 0, 0, 0.7); ctx.rectangle(0, H - 560, W, 560); ctx.set_source(g); ctx.fill()
        for i, l in enumerate(subtitle.split('|')): text(l, W / 2, H - 230 + i * 120, 104, acc if i == len(subtitle.split('|')) - 1 else (1, 1, 1), sw=20)
    else:
        g = cairo.LinearGradient(0, 0, W, 0); g.add_color_stop_rgba(0, 0, 0, 0, 0.72); g.add_color_stop_rgba(0.6, 0, 0, 0, 0.1); g.add_color_stop_rgba(1, 0, 0, 0, 0); ctx.rectangle(0, 0, W, H); ctx.set_source(g); ctx.fill()
        text('SOMEONE WAS THERE', 70, 95, 40, (1, 0.95, 0.85), sw=8, align='left')
        for i, l in enumerate(title.split('|')): text(l, 70, 230 + i * 108, 100, (1, 1, 1), sw=18, align='left')
        for i, l in enumerate(subtitle.split('|')): text(l, 70, 520 + i * 110, 92, acc, sw=18, align='left')
        pill(70, 830, 400, 100, acc); text(part, 270, 900, 58, (0.05, 0.03, 0.08), stroke=acc, sw=1)
    surf.flush(); res = np.frombuffer(surf.get_data(), np.uint8).reshape(H, surf.get_stride())[:, :W * 4].reshape(H, W, 4)
    cv2.imwrite(out, res[..., :3], [cv2.IMWRITE_JPEG_QUALITY, 92])
if __name__ == '__main__':
    compose('bg_t1.png', 'cut_p1.png', 'thumb1.jpg', 'PART 1', 'THE DOOR WAS|LOCKED', (255, 210, 63))
    compose('bg_t2.png', 'cut_p2.png', 'thumb2.jpg', 'PART 2', '"MY OTHER|FAMILY"', (64, 224, 208))
    compose('bg_t3.png', 'cut_p3.png', 'thumb3.jpg', 'PART 3', 'THE FIFTH|PERSON', (255, 95, 120))
