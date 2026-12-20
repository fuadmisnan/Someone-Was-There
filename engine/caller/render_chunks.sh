#!/bin/bash
# Render the long video in 60 s segments; finished segments are kept, so a restart resumes.
cd /home/claude/swt4
DUR=$(python3 -c "import json;print(json.load(open('tl_epL.json'))['dur'])")
N=$(python3 -c "import math;print(math.ceil($DUR/60))")
for ((k=0;k<N;k++)); do
  f=$(printf "segL_%02d.mp4" $k); [ -f "$f" ] && continue
  t0=$((k*60)); t1=$(python3 -c "print(min($DUR,($k+1)*60))")
  python3 render.py L video tmp_seg.mp4 $t0 $t1 > rlog_L.txt 2>&1 && mv tmp_seg.mp4 "$f"
done
ls segL_*.mp4 | sed "s/.*/file '&'/" > segs.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i segs.txt -c copy vL.mp4
