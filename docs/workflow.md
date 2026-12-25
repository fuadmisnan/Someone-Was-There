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

## Realistic horror short (Nazarte, ~35–40 s) — learned from the user's own edit of "Closing Time" (21 Dec 2026)
Reference edit: 37 s, 1080x1920, 22 shots, CapCut.

**Story order must be physically logical** (cause → reaction → action). Reference order:
store exterior → counting cash → clock 11:58 → picks up keys → walks to door → switches lights off at the door →
dark aisle POV → hears something → scared face ("Hello? Who's there?!") → slow steps → can falls → phone flashlight →
scratched door → pushes door → storeroom → shadow on ceiling → stumbles back → hides, covering mouth →
creature on ceiling → drops → face lunges at camera → 0.5 s black → logo.
- Remove any shot whose lighting contradicts the timeline (e.g. a bright store after the lights were switched off).
- Every reaction shot must follow the thing that caused it; never show the reaction first.
- One idea per shot, 1.5–3 s holds, mostly real speed (no heavy slow-motion stretching).

**Look:** one consistent grade for the whole film: dark, desaturated, cold green tint, crushed blacks, heavy vignette.

**Sound:**
- A continuous horror ambience bed under everything (room tone/drone ~-22 dB RMS). Never drop to dead digital silence;
  "quiet" moments are just the bed.
- Foley exactly on the visible action (switch, keys, steps, can, door creak) — moved together with the cut.
- Climax is the loudest part (peaks near 0 dBFS): creature shriek + woman's scream across the lunge (~3 s), then a boom on the cut to the logo.
- Black after the lunge is short (~0.5 s), logo card ~1.5 s.

**Generation:** 1 nano-banana reference image of the lead (face consistency) + OmniFlash 10 s clips (prompt 3–5 shots each), then cut.

## QC rules before approving any real-animated Short (added 23 Dec 2026)
Lesson from Toyol v1 (5 errors passed a 0.5 s QC: parang gripped by the blade in the hook, toyol switching sides at the climax, a stray hand on a post, footprints that looked like blood, flashlight changing hands).
- Normal grid every 0.5 s for the whole clip.
- Every hand–object action (grab, pull, swing, open), every turn of a character, and the entire hook: check every 0.1 s.
- Count hands/legs/people in every shot; no disembodied limbs.
- Weapons and tools must be held by the handle.
- The creature must stay where it was last seen between consecutive shots (no teleporting).
- Check shape and colour of traces (footprints, liquid): red/brown blobs read as blood.
- Any error in the hook or climax = regenerate, never patch.
- Only send the video to the user after this checklist passes, and list what was checked.

## Motion realism line (added 25 Dec 2026, user rule)
Every video prompt (PixVerse / Muse / OmniFlash) must include this line, to force inertia & friction and remove the "plastic" AI motion:
`heavy motion, natural gravity, subtle cloth drag, 24fps motion blur`

## Long film rules (added 25 Dec 2026, from KUYANG)
- Format: 16:9 film 3-4 min, Muse 2 Promo i2v + nano-banana refs, native-language dialogue, English burned subs, no narrator.
- Hook 0-15 s from the climax clip: keep the full action (fall, leaving the lamp behind, running, stopping, the full scream). Do not cut the scream short. Only the reveal is held back.
- Shots 2-3 s, but do not cut away a shot that carries the action/emotion (user prefers a cinematic beat over a tiny glitch).
- Before sending, QC EVERY shot at 1.5-4 fps with large frames, checking:
  - props used correctly (hammer for nails, never fingers/fists);
  - headwear on in every shot (peci/kopiah), incl. close-ups;
  - anatomy in hugs (head/body facing the same way; shoot hugs from the side);
  - light source never changes type (glass oil lamp stays a glass lamp);
  - both hands on the paddle, no stray hands to the face;
  - same character never changes clothes; new characters must look clearly different;
  - scene order is logical (check the house before saying goodbye, etc.);
  - set details match the climax (salt/nails on the same window sill);
  - black bars / stray frames from the reference image at clip starts.
- Fix by regenerating a short 15 s clip of only the broken beat, then recut.
