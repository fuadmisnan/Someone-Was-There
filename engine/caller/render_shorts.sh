#!/bin/bash
cd /home/claude/swt4
for e in 1 2 3; do [ -f v$e.mp4 ] && continue; python3 render.py $e video tmp_v$e.mp4 > rlog_$e.txt 2>&1 && mv tmp_v$e.mp4 v$e.mp4; done
