# Production & publishing workflow (from 20 Dec 2026)

## Order
1. Build ALL Shorts episodes of a story first (usually 2-3 parts, vertical 9:16, max 2:55 each).
2. Only after the Shorts, build the long video (16:9, 9-12 min).
3. Publish all Shorts first; the long video is published after the last Short.

## Long video must NOT feel like a re-upload of the Shorts
- Rewrite the narration (different wording), new cold open, new scenes/flashbacks, different camera angles and shot order,
  different music, chapter cards. Reuse sets/characters only.

## Scheduling
- Each platform at its OWN best hour from Metricool getBestTimeToPostByNetwork (youtube vs facebook can differ).
- YouTube uploads go through Metricool's API quota, which resets at midnight Pacific (16:00 MYT).
  If a YouTube post fails with "Video Uploads per day", reschedule it for after 16:00 MYT.
- Captions: see caption-rules.md (never mention release times).

## Status reports
- After every scheduled publish time, check getScheduledPosts and report to the owner:
  published link per platform, or the full error + what was done about it.

## Thumbnails
- Must show: story title, episode/part, and a subtitle (hook line).
- Background must be bright and colourful (not dark): generate the background in Nazarte
  (nano-banana-3, 0.5 credit) in vivid colours, composite the 3D character render on top, then add text.


## Video penuh: YouTube sahaja (mulai 19 Dis 2026)
Video panjang/penuh hanya dipost di YouTube. Jangan jadualkan video penuh di Facebook. Facebook hanya untuk Shorts/Reels.

## Hantar semua video selepas render (mulai 19 Dis 2026)
Setiap kali render siap, hantar SEMUA video akhir kepada pengguna dalam chat: setiap Shorts dan video penuh.

## Audio bersih tanpa hiss (mulai 19 Dis 2026)
Jangan guna moving-average sebagai lowpass untuk noise (bocor frekuensi tinggi = hiss). Guna Butterworth (scipy sosfiltfilt). Semua bunyi bukan suara (ambience, skor, SFX) dilowpass 5 kHz; hanya suara yang bawa frekuensi tinggi. Ukur hiss 4–16 kHz di celah senyap sebelum hantar: sasaran bawah -60 dBFS.

## Label siri pada setiap Shorts (mulai 19 Dis 2026)
Setiap Shorts mesti ada label di atas: nama cerita + "EPISODE n/N" (contoh EPISODE 1/3). Selepas mux audio, jalankan:
python3 tools/series_header.py IN.mp4 OUT.mp4 "STORY TITLE" n N '#accent'
Label pada y≈112–190 px supaya tak bertindih dengan label nama watak (y≈300).
