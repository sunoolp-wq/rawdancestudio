# 릴스 티저 3안-B(가운데 넓은 화면 + 위아래는 같은 영상 흐리게 채움). 3안(2안 + 사람 안 잘리게: det.py로 사람 위치 → track.py 경로, 확대 없이 패닝만):  세로 꽉 찬 화면, 음원 37.01~49.56 끊김 없이, 4명 영상을 사람 따라 천천히 패닝 → 단체 공중 → 베이스 쾅 암전 → 제목·COMING SOON
# 사용: python3 teaser2.py preview|final   (base4.mp4 = 4차 확대 전 1920x1080, 영상 시각 = 음원 시각)
import sys, subprocess, numpy as np, cv2
MODE=sys.argv[1] if len(sys.argv)>1 else 'preview'
OW,OH=(1080,1920) if MODE=='final' else (540,960)
OUT='boss_from_birth_teaser_reels_B.mp4' if MODE=='final' else 'teaser_B_preview.mp4'
T0,TCUT,TEND=37.01,49.56,15.0      # 음원 시작, 암전(베이스 쾅), 티저 길이
FPS=30; SW,SH=1920,1080
# (음원 시각, 중심x(px), 배율) — 사이는 부드럽게
K=[(37.01,1000,1.00),(39.30,850,1.08),(39.87,650,1.05),(40.30,500,1.00),(40.60,1450,1.00),(41.00,1150,1.05),
   (41.60,900,1.08),(42.10,780,1.08),(42.72,820,1.05),(43.50,860,1.10),(44.10,950,1.05),(44.60,1000,1.10),
   (45.02,1250,1.05),(45.80,1250,1.10),(46.16,820,1.05),(47.30,900,1.08),(48.27,960,1.00),
   (49.32,960,1.12),(49.32,960,1.00),(49.56,960,1.04)]
import json
TR=json.load(open('track.json'))
def at(t):
    if t<48.27: return float(np.interp(t,TR['t'],TR['x'])), 1.0
    if t<49.32:                                     # 카메라로 달려와 뛰기: 가운데 + 살짝 밀기
        u=(t-48.27)/1.05; u=3*u*u-2*u**3
        return float(np.interp(48.27,TR['t'],TR['x']))*(1-u)+960*u, 1.0+0.08*u
    return 960.0, 1.0+0.04*(t-49.32)/0.24
yy,xx=np.mgrid[0:OH,0:OW]; r=np.sqrt(((xx-OW/2)/(OW/2))**2+((yy-OH*0.47)/(OH/2))**2)
vig=np.clip(1.05-0.45*np.clip(r-0.35,0,None),0.45,1.0)[...,None].astype(np.float32)
end=cv2.imread('cards/vend2.png',cv2.IMREAD_UNCHANGED); end=cv2.resize(end,(OW,OH),interpolation=cv2.INTER_AREA)
ea=end[...,3:4].astype(np.float32)/255; ec=end[...,:3].astype(np.float32)
src=subprocess.Popen(['ffmpeg','-loglevel','error','-ss',str(T0),'-t',str(TCUT-T0+0.1),'-i','base4.mp4','-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{OW}x{OH}','-r',str(FPS),'-i','-',
   '-ss',str(T0),'-t',str(TEND),'-i','src/music.mp3','-filter_complex',
   f'[1:a]afade=t=in:d=0.25,afade=t=out:st={TCUT-T0+0.12}:d=0.7,apad[a]','-map','0:v','-map','[a]','-t',str(TEND),
   '-c:v','libx264','-crf','18' if MODE=='final' else '26','-preset','medium' if MODE=='final' else 'veryfast',
   '-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',OUT],stdin=subprocess.PIPE)
n=0; N=int(round(TEND*FPS)); last=None
while n<N:
    t=T0+n/FPS
    if t<TCUT:
        b=src.stdout.read(SW*SH*3)
        if len(b)<SW*SH*3: b=last
        last=b
        f=np.frombuffer(b,np.uint8).reshape(SH,SW,3)
        cx,z=at(t); cw=SH*OW/OH/z; ch=SH/z
        cx=min(max(cx,cw/2),SW-cw/2); cy=min(max(SH*0.5,ch/2),SH-ch/2)
        M=np.float32([[OW/cw,0,-(cx-cw/2)*OW/cw],[0,OH/ch,-(cy-ch/2)*OH/ch]])
        bg=cv2.warpAffine(f,M,(OW,OH),flags=cv2.INTER_LINEAR)
        bg=cv2.GaussianBlur(cv2.resize(bg,(OW//8,OH//8)),(0,0),3); bg=cv2.resize(bg,(OW,OH)).astype(np.float32)*0.45
        BW=1215/z; bx=min(max(960+(cx-960)*0.5,BW/2),SW-BW/2); bh=OW*SH/BW*(1/z) if False else int(OW*(SH/z)/BW)
        fg=cv2.resize(f[int(SH/2-SH/z/2):int(SH/2+SH/z/2), int(bx-BW/2):int(bx+BW/2)],(OW,bh),interpolation=cv2.INTER_AREA)
        y0=int(OH*0.47-bh/2); bg[y0:y0+bh]=fg; g=bg
        g=np.clip((g/255)**1.12*255*0.92*vig,0,255)      # 티저용 조금 더 어둡게 + 가장자리 어둡게
        out=g.astype(np.uint8)
    else:
        te=t-(TCUT-T0)-T0+T0; dt=t-TCUT
        a=np.clip((dt-0.55)/0.3,0,1)                     # 암전 0.55초 뒤 글자
        out=(ec*ea*a).astype(np.uint8)
    enc.stdin.write(out.tobytes()); n+=1
enc.stdin.close(); enc.wait(); src.kill(); print('done',OUT)
