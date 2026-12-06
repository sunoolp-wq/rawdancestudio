#!/usr/bin/env python3
"""유튜브 수업 영상 → 쇼츠 1개 (원장님 2026-12-06). 원장님 맥에서 돌린다 (클라우드는 유튜브 다운로드가 막힘).
규칙: 영상 위 글자 없음 · 쌤이 처음 나오는 장면부터 첫 장면 전환 전까지(최대 1분) · 끝 1초 소리 줄임 + RAW 로고 2초
      · 썸네일 = 쌤 첫 장면 캡처 + 곡명/이름/장르 3줄 · 발행은 원장님 확인 후 하루 1개

1) 받기 + 미리보기 시트 (Claude가 보고 시각을 고른다)
   .venv/bin/python tools/yt-shorts/make_short.py sheet --url https://youtu.be/XXXX [--to 75]
   → ~/Movies/RAW 영상공장/쇼츠/원본/<id>.mp4, <id>_sheet.jpg (0.5초마다 한 칸, 칸마다 초 표시)
2) 만들기
   .venv/bin/python tools/yt-shorts/make_short.py make --video 원본.mp4 --start 춤시작 --end 장면전환 --thumb 썸네일초
        --teacher SUNGMI --genre POPPING --track "곡명" [--pick-x 0.5] [--pick-t 1]
   → ~/Movies/RAW 영상공장/쇼츠/<TEACHER>_<GENRE>_<id>/short.mp4, thumb.jpg, chk.jpg, qa/
"""
import argparse, json, os, re, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PY = str(ROOT / ".venv/bin/python") if (ROOT / ".venv/bin/python").exists() else sys.executable
OUT = Path.home() / "Movies" / "RAW 영상공장" / "쇼츠"
OUTRO, FADE, MAXLEN = 2.0, 1.0, 60.0          # 로고 2초 · 소리 1초 · 전체 1분

def run(cmd, **kw):
    print("$", " ".join(map(str, cmd)), flush=True); return subprocess.run(list(map(str, cmd)), check=True, **kw)

def sheet(a):
    src = OUT / "원본"; src.mkdir(parents=True, exist_ok=True)
    vid = re.search(r"(?:v=|youtu\.be/|shorts/)([\w-]{11})", a.url); vid = vid.group(1) if vid else "video"
    mp4 = src / f"{vid}.mp4"
    if not mp4.exists():   # 4K까지 (세로로 자르면 가로 폭 1/3만 쓰므로 해상도가 높아야 선명)
        run([PY, "-m", "yt_dlp", "-f", "bv*[height<=2160]+ba/b", "--merge-output-format", "mp4", "-o", str(mp4), a.url])
    info = subprocess.run([PY, "-m", "yt_dlp", "--skip-download", "--print", "%(title)s\t%(upload_date)s", a.url], capture_output=True, text=True).stdout.strip()
    tmp = Path(tempfile.mkdtemp())
    # 0.5초마다 한 칸, 칸 위에 초 → 10칸 x N줄
    run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-t", a.to, "-i", mp4, "-vf",
         "fps=2,scale=384:-2,drawtext=text='%{eif\\:floor(t)\\:d}.%{eif\\:mod(n\\,2)*5\\:d}':fontsize=26:fontcolor=yellow:box=1:boxcolor=black@0.5:x=6:y=6,tile=10x" +
         str(int(float(a.to) * 2 / 10 + 0.999)), "-frames:v", "1", src / f"{vid}_sheet.jpg"])
    print(json.dumps({"video": str(mp4), "sheet": str(src / f"{vid}_sheet.jpg"), "youtube": info}, ensure_ascii=False))

def make(a):
    s, e = float(a.start), float(a.end)
    dance = min(e - s, MAXLEN - OUTRO)                 # 춤 부분 (최대 58초)
    dur = dance + OUTRO                                # 로고 2초는 장면 전환 뒤를 덮음 (디졸브 안 보이게, 소리는 이어짐)
    vid = Path(a.video).stem
    d = OUT / f"{a.teacher}_{a.genre}_{vid}".replace(" ", "_"); d.mkdir(parents=True, exist_ok=True)
    v = d / "follow.mp4"
    run([PY, ROOT / "tools/class-reel/follow_yolo.py", "--video", a.video, "--start", s, "--dur", f"{dur:.2f}", "--out", v,
         "--pick-x", a.pick_x, "--pick-t", a.pick_t, "--check", d / "chk.jpg"])
    run(["node", ROOT / "tools/class-reel/add_title.js", "--video", v, "--notitle", "1", "--outro", OUTRO, "--fade", FADE, "--out", d / "short.mp4"])
    run([PY, ROOT / "tools/class-reel/thumb.py", "--video", a.video, "--at", a.thumb, "--title", a.teacher, "--name", a.genre,
         "--track", a.track, "--out-v", d / "thumb.jpg"])
    run([sys.executable, ROOT / "tools/video-kit/qa_video.py", d / "short.mp4"])
    v.unlink(missing_ok=True)
    json.dump({"youtube_id": vid, "start": s, "end": e, "dance": round(dance, 2), "thumb": float(a.thumb), "teacher": a.teacher,
               "genre": a.genre, "track": a.track}, open(d / "info.json", "w"), ensure_ascii=False, indent=1)
    print(d)

ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
p = sp.add_parser("sheet"); p.add_argument("--url", required=True); p.add_argument("--to", default="75")
p = sp.add_parser("make")
for k in ("video", "start", "end", "thumb", "teacher", "genre", "track"): p.add_argument("--" + k, required=True)
p.add_argument("--pick-x", default="0.5"); p.add_argument("--pick-t", default="1")
a = ap.parse_args(); {"sheet": sheet, "make": make}[a.cmd](a)
