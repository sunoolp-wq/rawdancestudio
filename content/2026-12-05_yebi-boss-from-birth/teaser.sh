#!/bin/bash
# 릴스 티저 (9:16, 약 16초). 원본: 4차 최종 boss_from_birth_v4.mp4 (영상 시각 = 음원 시각)
# 0~1.62 제목 / 로비 11.31~15.88 / 4명 42.72~49.32 + 단체 공중 49.32~49.56 / 베이스 쾅에 암전 → COMING SOON (음원 69.61 박)
# 사용: ./teaser.sh preview | final
set -e
MODE=${1:-preview}
if [ "$MODE" = final ]; then S=1080:1920; Q="-crf 18 -preset medium"; OUT=boss_from_birth_teaser_reels.mp4
else S=540:960; Q="-crf 26 -preset veryfast"; OUT=boss_from_birth_teaser_preview.mp4; fi
V=boss_from_birth_v4.mp4
BAND="crop=1350:1080:285:0,scale=1080:864:flags=lanczos,setsar=1"
ffmpeg -loglevel error -y \
 -f lavfi -t 16.2 -i color=c=black:s=1080x1920:r=30 \
 -ss 11.31 -t 4.57 -i $V -ss 42.72 -t 6.84 -i $V \
 -i cards/vtitle1.png -i cards/vtitle2.png -i cards/vtitle3.png -i cards/vband.png -loop 1 -t 3 -r 30 -i cards/vsoon.png \
 -i src/music.mp3 \
 -filter_complex "
 [1:v]$BAND[a];[2:v]$BAND[b];[a][b]concat=n=2:v=1:a=0,setpts=PTS-STARTPTS+1.62/TB[band];
 [0:v][3:v]overlay=enable='between(t,0.43,0.91)'[x1];[x1][4:v]overlay=enable='between(t,0.91,1.30)'[x2];[x2][5:v]overlay=enable='between(t,1.30,1.62)'[x3];
 [x3][band]overlay=0:470:eof_action=pass[x4];[x4][6:v]overlay=enable='between(t,1.62,13.03)'[x5];
 [7:v]format=rgba,fade=in:st=0:d=0.15:alpha=1,setpts=PTS-STARTPTS+13.73/TB[soon];[x5][soon]overlay=eof_action=pass,scale=$S,format=yuv420p,setsar=1[v];
 [8:a]asplit=5[m1][m2][m3][m4][m5];
 [m1]atrim=0:1.62,asetpts=PTS-STARTPTS,afade=t=out:st=1.60:d=0.02[s1];
 [m2]atrim=11.31:15.88,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st=4.55:d=0.02[s2];
 [m3]atrim=42.72:49.56,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st=6.82:d=0.02[s3];
 [m4]atrim=49.56:50.06,asetpts=PTS-STARTPTS,afade=t=out:st=0.15:d=0.35,apad=pad_dur=0.2[s4];
 [m5]atrim=69.61:72.08,asetpts=PTS-STARTPTS,afade=t=out:st=0.9:d=1.57[s5];
 [s1][s2][s3][s4][s5]concat=n=5:v=0:a=1[aud]" \
 -map "[v]" -map "[aud]" -t 16.2 -r 30 -c:v libx264 $Q -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $OUT
echo done $OUT
