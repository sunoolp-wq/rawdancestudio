# 입력 영상(확대 없음)을 zoom4.py 대로 확대·흔들기 → stdout(raw bgr24). 사용: python3 zoom_apply4.py base.mp4 W H
import sys, subprocess, numpy as np, cv2
sys.path.insert(0, '.')
from zoom4 import K, SHAKE
def at(t):
    for i in range(len(K)-1):
        t0,z0,m,x0,y0=K[i]; t1,z1,_,x1,y1=K[i+1]
        if t < t1:
            if m in ('hold','cut') or t1<=t0: return z0,x0,y0
            u=(t-t0)/(t1-t0)
            if m=='ease': u=3*u*u-2*u**3
            return z0+(z1-z0)*u, x0+(x1-x0)*u, y0+(y1-y0)*u
    return K[-1][1],K[-1][3],K[-1][4]
W,H=int(sys.argv[2]),int(sys.argv[3]); FPS=30
rng=np.random.default_rng(7)
src=subprocess.Popen(['ffmpeg','-loglevel','error','-i',sys.argv[1],'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
n=0; out=sys.stdout.buffer
while True:
    b=src.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    f=np.frombuffer(b,np.uint8).reshape(H,W,3); t=n/FPS
    z,cx,cy=at(t); dx=dy=0.0
    for s0,s1,a in SHAKE:
        if s0<=t<s1:
            z=max(z,1.0+0.25*(t-s0)/(s1-s0)); k=a*W/1920
            dx,dy=rng.uniform(-k,k),rng.uniform(-k,k)
    if abs(z-1)>1e-4 or dx or dy:
        z=max(z,1.0+2*max(abs(dx),abs(dy))/min(W,H)*1.2)
        cxp=min(max(cx*W,W/(2*z)),W-W/(2*z)); cyp=min(max(cy*H,H/(2*z)),H-H/(2*z))
        # 중심 (cxp,cyp)를 화면 가운데로 보내며 z배 확대
        M=np.float32([[z,0,W/2-z*cxp+dx],[0,z,H/2-z*cyp+dy]])
        f=cv2.warpAffine(f,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
    out.write(f.tobytes()); n+=1
