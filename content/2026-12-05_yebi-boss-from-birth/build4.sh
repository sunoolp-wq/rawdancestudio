#!/bin/bash
# 4차: 2-1 끝(카메라로 달려와 점프, 1.36배 빠르게) → 단체 점프 장면으로 이어 붙임, 끝은 하이파이브로 카메라 '탁' → 암전 → 끝 화면
# 음원 시각 = 영상 시각 + (4376 −0.78 / 4379 +31.37 / 4382 +30.92)
# 사용: ./build4.sh preview (960x540 빠른 검수용) | ./build4.sh final (1920x1080)
set -e
MODE=${1:-preview}
if [ "$MODE" = final ]; then W=1920; H=1080; Q="-crf 18 -preset medium"; QB="-crf 10 -preset fast"; OUT=boss_from_birth_v4.mp4
else W=960; H=540; Q="-crf 26 -preset veryfast"; QB="-crf 18 -preset ultrafast"; OUT=boss_from_birth_v4_preview.mp4; fi
TM="zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p"
G(){ echo "$TM,lutyuv=y='255*pow(clip(($1*val+($2))/255\,0\,1)\,$3)',hue=s=1.05,scale=$W:$H:flags=lanczos,fps=30,format=yuv420p,setsar=1"; }
ffmpeg -loglevel error -y \
 -f lavfi -t 1.62 -i color=c=black:s=1920x1080:r=30 \
 -ss 2.40 -t 29.66 -i src2/IMG_4376.MOV \
 -ss 0 -t 16.90 -i src2/IMG_4379.MOV \
 -ss 16.90 -t 1.43 -i src2/IMG_4379.MOV \
 -ss 18.40 -t 18.80 -i src2/IMG_4382.MOV \
 -f lavfi -t 1.49 -i color=c=black:s=${W}x${H}:r=30 \
 -f lavfi -t 5.0 -i color=c=black:s=1920x1080:r=30 \
 -i cards/title1.png -i cards/title2.png -i cards/title3.png -loop 1 -t 5.0 -r 30 -i cards/end.png \
 -filter_complex "
 [0:v][7:v]overlay=enable='between(t,0.43,0.90)'[i1];[i1][8:v]overlay=enable='between(t,0.90,1.29)'[i2];[i2][9:v]overlay=enable='gte(t,1.29)',scale=$W:$H,format=yuv420p,setsar=1[intro];
 [1:v]$(G 1.336 -63.9 1.58)[c1];
 [2:v]$(G 1.348 -86.1 1.12),tpad=start_duration=0.09:start_mode=clone[c2a];
 [3:v]setpts=(PTS-STARTPTS)/1.362,$(G 1.348 -86.1 1.12),trim=0:1.05[c2b];
 [4:v]$(G 1.183 -5.7 0.98)[c3];
 [5:v]format=yuv420p,setsar=1[blk];
 [10:v]format=rgba,fade=in:st=0:d=0.4:alpha=1[ec];[6:v][ec]overlay,scale=$W:$H,format=yuv420p,setsar=1[end];
 [intro][c1][c2a][c2b][c3][blk][end]concat=n=7:v=1:a=0,trim=0:74.6,setpts=PTS-STARTPTS[v]" \
 -map "[v]" -an -c:v libx264 $QB base4.mp4
python3 zoom_apply4.py base4.mp4 $W $H | ffmpeg -loglevel error -y -f rawvideo -pix_fmt bgr24 -s ${W}x${H} -r 30 -i - -i src/music.mp3 \
 -filter_complex "[1:a]atrim=0:74.6,afade=t=out:st=72.2:d=2.4[a]" -map 0:v -map "[a]" \
 -c:v libx264 $Q -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $OUT
echo done $OUT
