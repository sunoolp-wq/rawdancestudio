# det.json(사람 상자) → 세로 화면 가장자리가 사람 몸을 자르지 않는 중심x 경로 → track.json
import json, numpy as np, sys
sys.path.insert(0,'.')
d=json.load(open('det.json')); ts=sorted(d,key=float)
CW=607.5                                    # 세로 9:16 자르기 폭 (확대 없음)
PRIOR=[(37.0,1000),(39.3,850),(39.87,650),(40.3,500),(40.6,1450),(41.0,1150),(41.6,900),(42.1,780),(42.72,820),
       (43.5,860),(44.1,950),(44.6,1000),(45.02,1250),(45.8,1250),(46.16,820),(47.3,900),(48.27,960),(49.6,960)]
pt=np.array([p[0] for p in PRIOR]); px=np.array([p[1] for p in PRIOR])
cand=np.arange(CW/2,1920-CW/2+1,8)
xs=[]
for k in ts:
    t=float(k); prior=np.interp(t,pt,px)
    boxes=[b for b in d[k] if b[2]>=0.35]
    cost=0.35*np.abs(cand-prior)/300
    for x0,x1,s,*_ in boxes:
        x0+=0.06*(x1-x0); x1-=0.06*(x1-x0)          # 상자 여유(팔 끝) 조금 덜어냄
        w=x1-x0; L=cand-CW/2; R=cand+CW/2
        inside=np.clip(np.minimum(R,x1)-np.maximum(L,x0),0,None)/w
        cut=np.where((inside>0.02)&(inside<0.98),np.minimum(inside,1-inside)*2,0)
        cost+=s*cut
    xs.append(cand[np.argmin(cost)] if boxes else prior)
xs=np.array(xs,float)
# 부드럽게: 중앙값(5) → 가우시안(σ=3 샘플=0.3초)
m=np.array([np.median(xs[max(0,i-2):i+3]) for i in range(len(xs))])
k=np.exp(-0.5*(np.arange(-9,10)/3.0)**2); k/=k.sum()
sm=np.convolve(np.pad(m,9,mode='edge'),k,mode='valid')
json.dump({'t':[float(t) for t in ts],'x':[round(float(v),1) for v in sm]},open('track.json','w'))
for i in range(0,len(ts),5): print(ts[i],int(xs[i]),int(sm[i]))
