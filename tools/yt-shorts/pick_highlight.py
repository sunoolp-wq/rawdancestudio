#!/usr/bin/env python3
"""수업 영상에서 쇼츠로 쓸 하이라이트 구간 자동 고르기 (2026-12-06).
점수 = 소리 크기(음악이 센 곳) + 화면 움직임(동작이 큰 곳). 길이 --len 초짜리 창 중 점수 합이 가장 높은 곳.
사용: python3 pick_highlight.py --video 수업.mp4 [--len 30] [--skip 2] [--json out.json]
"""
import argparse, json, subprocess, numpy as np
ap = argparse.ArgumentParser(); ap.add_argument('--video', required=True); ap.add_argument('--len', type=float, default=30)
ap.add_argument('--skip', type=float, default=2.0, help='앞뒤 이 초는 빼기 (인사·끝 정리)'); ap.add_argument('--json'); a = ap.parse_args()
STEP = 0.5
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', a.video]).decode())
# 소리: 8kHz 모노 → 0.5초마다 RMS
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.video, '-vn', '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], capture_output=True).stdout
au = np.frombuffer(raw, np.int16).astype(np.float32); n = int(dur / STEP); hop = int(8000 * STEP)
rms = np.array([np.sqrt(np.mean(au[i * hop:(i + 1) * hop] ** 2) + 1e-9) for i in range(n)]) if len(au) else np.zeros(n)
# 움직임: 4fps 160x90 흑백 → 이웃 프레임 차이
W, H, FPS = 160, 90, 4
vr = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.video, '-vf', f'fps={FPS},scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
fr = np.frombuffer(vr, np.uint8).reshape(-1, H, W).astype(np.float32)
md = np.r_[0, np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))]
mot = np.array([md[int(i * STEP * FPS):int((i + 1) * STEP * FPS)].mean() if int(i * STEP * FPS) < len(md) else 0 for i in range(n)])
z = lambda x: (x - x.mean()) / (x.std() + 1e-9)
score = z(rms) + z(mot)
L = int(a.len / STEP); lo = int(a.skip / STEP); hi = n - int(a.skip / STEP) - L
if hi <= lo:   # 영상이 짧으면 전체
    best, start = 0, 0.0
else:
    cs = np.r_[0, np.cumsum(score)]; sums = [cs[i + L] - cs[i] for i in range(lo, hi + 1)]
    best = lo + int(np.argmax(sums)); start = best * STEP
    # 시작을 박자 들어가는 곳으로: 앞 1초 안에서 소리가 가장 작은 칸 다음으로 당김
    w = rms[max(0, best - 2):best + 1]
    if len(w): start = max(0.0, (max(0, best - 2) + int(np.argmin(w))) * STEP)
out = {'video': a.video, 'duration': round(dur, 2), 'start': round(start, 2), 'len': min(a.len, dur), 'score_peak_t': round(float(np.argmax(score)) * STEP, 1)}
print(json.dumps(out, ensure_ascii=False))
if a.json: json.dump(out, open(a.json, 'w'), ensure_ascii=False, indent=1)
