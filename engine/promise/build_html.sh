#!/bin/bash
cd /home/claude/swt7
cat part_head.html part_person.js part_lib.js part_kit.js part_promise.js part_util.js part_common.js part_promise_shots.js part_rr.js part_cctv.js part_render.js > promise.html
[ -f part_promise_long.js ] && cat part_head.html part_person.js part_lib.js part_kit.js part_promise.js part_util.js part_common.js part_promise_shots.js part_promise_long.js part_rr.js part_cctv.js part_render.js > promise_long.html
echo ok
