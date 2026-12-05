# 사람 위치 찾기 (mediapipe 사물 인식, person) → det.json {t: [[x0,x1,score],...]} (x는 1920 기준 px)
import sys, json, subprocess, numpy as np
sys.path.insert(0, sys.argv[1])
import mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
det=vision.ObjectDetector.create_from_options(vision.ObjectDetectorOptions(base_options=BaseOptions(model_asset_path=sys.argv[2]),score_threshold=0.3,max_results=12,category_allowlist=['person']))
T0,T1,STEP=float(sys.argv[3]),float(sys.argv[4]),0.1
p=subprocess.Popen(['ffmpeg','-loglevel','error','-ss',str(T0),'-t',str(T1-T0),'-i','base4.mp4','-vf','fps=10,scale=960:540','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
out={}; n=0
while True:
    b=p.stdout.read(960*540*3)
    if len(b)<960*540*3: break
    f=np.frombuffer(b,np.uint8).reshape(540,960,3).copy()
    r=det.detect(mp.Image(image_format=mp.ImageFormat.SRGB,data=f))
    out[round(T0+n*STEP,2)]=[[d.bounding_box.origin_x*2,(d.bounding_box.origin_x+d.bounding_box.width)*2,round(d.categories[0].score,2),d.bounding_box.origin_y*2,(d.bounding_box.origin_y+d.bounding_box.height)*2] for d in r.detections]
    n+=1
json.dump(out,open('det.json','w'))
print(n, 'frames; sample', list(out.items())[5])
