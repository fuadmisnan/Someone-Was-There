#!/bin/bash
cd /home/claude/swt6
cat part_head.html part_person.js part_lib.js part_kit.js part_island.js part_util.js part_common.js part_island_shots.js part_rr.js part_cctv.js part_render.js > island.html
[ -f part_island_long.js ] && cat part_head.html part_person.js part_lib.js part_kit.js part_island.js part_util.js part_common.js part_island_shots.js part_island_long.js part_rr.js part_cctv.js part_render.js > island_long.html
echo ok
