#!/bin/bash
# 3차(어둡게, 4382 끝 바닥샷 전 67.34 비트에서 엔딩카드). 2차: 드라이브 새 원본(아이폰 HDR) IMG_4376 / 4379 / 4382. 음원 시각 = 영상 시각 + 오프셋: 4376 -0.78 / 4379 +31.37 / 4382 +30.92
set -e
TM="zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p"
G(){ echo "$TM,lutyuv=y='255*pow(clip(($1*val+($2))/255\,0\,1)\,$3)',hue=s=1.05,scale=1920:1080:flags=lanczos,fps=30,format=yuv420p,setsar=1"; }
ffmpeg -loglevel error -y \
 -f lavfi -t 1.62 -i color=c=black:s=1920x1080:r=30 \
 -ss 2.40 -t 29.66 -i src2/IMG_4376.MOV \
 -ss 0 -t 18.19 -i src2/IMG_4379.MOV \
 -ss 18.64 -t 17.78 -i src2/IMG_4382.MOV \
 -f lavfi -t 5.5 -i color=c=black:s=1920x1080:r=30 \
 -i cards/title1.png -i cards/title2.png -i cards/title3.png -loop 1 -t 5.5 -r 30 -i cards/end.png \
 -filter_complex "
 [0:v][5:v]overlay=enable='between(t,0.43,0.90)'[i1];[i1][6:v]overlay=enable='between(t,0.90,1.29)'[i2];[i2][7:v]overlay=enable='gte(t,1.29)',format=yuv420p,setsar=1[intro];
 [1:v]$(G 1.336 -63.9 1.58)[c1];
 [2:v]$(G 1.348 -86.1 1.12),tpad=start_duration=0.09:start_mode=clone[c2];
 [3:v]$(G 1.183 -5.7 0.98)[c3];
 [8:v]format=rgba,fade=in:st=0.3:d=0.6:alpha=1[ec];[4:v][ec]overlay,format=yuv420p,setsar=1[end];
 [intro][c1][c2][c3][end]concat=n=5:v=1:a=0,trim=0:72.84,setpts=PTS-STARTPTS[v]" \
 -map "[v]" -an -c:v libx264 -crf 10 -preset fast base.mp4
python3 zoom_apply.py base.mp4 | ffmpeg -loglevel error -y -f rawvideo -pix_fmt bgr24 -s 1920x1080 -r 30 -i - -i src/music.mp3 \
 -filter_complex "[1:a]atrim=0:72.84,afade=t=out:st=70.3:d=2.54[a]" -map 0:v -map "[a]" \
 -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart -shortest boss_from_birth_v3.mp4
