#!/bin/bash
cd /home/claude/swt5
cat part_head.html part_person.js part_lib.js part_kit.js part_hotel.js part_util.js part_hotel_shots.js part_rr.js part_cctv.js part_render.js > hotel.html
[ -f part_hotel_long.js ] && cat part_head.html part_person.js part_lib.js part_kit.js part_hotel.js part_util.js part_hotel_shots.js part_hotel_long.js part_rr.js part_cctv.js part_render.js > hotel_long.html
echo ok
