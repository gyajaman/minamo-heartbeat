#!/bin/bash
cd /home/claude/game; id=$1; col=$2
for e in neutral happy blush sad angry surprised love; do [ -f art/src/$id/$e.png ] || continue
  [ -f art/out/${id}_$e.png ] || python3 tools/convert.py art/src/$id/$e.png art/out/${id}_$e.png
  [ -f art/out/${id}_${e}_face.png ] || python3 tools/convert.py art/src/$id/$e.png art/out/${id}_${e}_face.png face "$col"
done
