#!/bin/bash
# 예비 쌤 Boss from Birth 재편집: 음원 시각 = 영상 시각. 오프셋(현장 소리↔음원 맞춤): 1:+1.62 / 2-1:+31.35 / 3:+26.74
set -e
G(){ echo "lutyuv=y='255*pow(clip(($1*val+($2))/255\,0\,1)\,$3)',hue=s=1.15,scale=1920:1080:flags=lanczos,fps=30,format=yuv420p,setsar=1"; }
OUT=${1:-boss_from_birth.mp4}
ffmpeg -loglevel error -y \
 -f lavfi -t 1.62 -i color=c=black:s=1920x1080:r=30 \
 -ss 0 -t 29.66 -i src/1.mp4 \
 -ss 0 -t 18.21 -i src/2-1.mp4 \
 -ss 22.82 -t 19.76 -i src/3.mp4 \
 -f lavfi -t 5.0 -i color=c=black:s=1920x1080:r=30 \
 -i cards/title1.png -i cards/title2.png -i cards/title3.png -i cards/end.png \
 -i src/music.mp3 \
 -filter_complex "
 [0:v][5:v]overlay=enable='between(t,0.43,0.90)'[i1];[i1][6:v]overlay=enable='between(t,0.90,1.29)'[i2];[i2][7:v]overlay=enable='gte(t,1.29)',format=yuv420p,setsar=1[intro];
 [1:v]$(G 1.25 -52 1.26)[c1];
 [2:v]$(G 1.397 -88.6 1.0),tpad=start_duration=0.07:start_mode=clone[c2];
 [3:v]$(G 1.30 -4 0.92),tpad=stop_duration=0.28:stop_mode=clone[c3];
 [8:v]format=rgba,fade=in:st=0.3:d=0.6:alpha=1[ec];[4:v][ec]overlay,format=yuv420p,setsar=1[end];
 [intro][c1][c2][c3][end]concat=n=5:v=1:a=0,trim=0:74.6,setpts=PTS-STARTPTS[v];
 [9:a]atrim=0:74.6,afade=t=out:st=72.0:d=2.6[a]" \
 -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart "$OUT"
