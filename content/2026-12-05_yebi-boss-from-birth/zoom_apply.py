# base.mp4(확대 없음)를 읽어 zoom.py 키프레임대로 확대·축소 → stdout(raw)로 내보냄
import sys, subprocess, numpy as np, cv2
sys.path.insert(0, '.')
from zoom import K
def Z(t):
    for i in range(len(K)-1):
        t0,z0,m=K[i]; t1,z1,_=K[i+1]
        if t < t1:
            if m in ('hold','cut'): return z0
            u=(t-t0)/(t1-t0)
            if m=='lin': return z0+(z1-z0)*u
            return z0+(z1-z0)*(3*u*u-2*u**3)
    return 1.0
W,H,FPS=1920,1080,30
src=subprocess.Popen(['ffmpeg','-loglevel','error','-i',sys.argv[1],'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
n=0; out=sys.stdout.buffer
while True:
    b=src.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    f=np.frombuffer(b,np.uint8).reshape(H,W,3); z=Z(n/FPS)
    if abs(z-1)>1e-4:
        cx,cy=W/2,H*0.48
        M=np.float32([[z,0,cx*(1-z)],[0,z,cy*(1-z)]])
        f=cv2.warpAffine(f,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
    out.write(f.tobytes()); n+=1
