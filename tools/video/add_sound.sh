#!/usr/bin/env bash
# Puts the narration on a video that GitHub rendered without sound (.github/workflows/render-videos.yml).
#   add_sound.sh <folder with <out>-<lang>-mute.mp4 and the poster> <folder with narration.wav> <out> <en|he>
# Writes <out>-<lang>.mp4 and the poster next to narration.wav; publish_video.py takes them from there. The picture is not encoded again.
set -euo pipefail
src="$1"; work="$2"; out="$3"; lang="$4"
ffmpeg -y -loglevel error -i "$src/$out-$lang-mute.mp4" -i "$work/narration.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 128k -ar 48000 -shortest \
  -metadata:s:a:0 "language=$([ "$lang" = he ] && echo heb || echo eng)" -movflags +faststart "$work/$out-$lang.mp4"
cp "$src/$out-$lang-poster.jpg" "$work/"
ffprobe -v error -show_entries stream=codec_name,duration -of csv=p=0 "$work/$out-$lang.mp4"
