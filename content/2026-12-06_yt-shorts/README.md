# 유튜브 수업 영상 → 쇼츠 자동 만들기 (샘플, 2026-12-06)

원장님 요청: "유튜브 채널에서 선생이 나온 하이라이트 부분을 숏츠로 자동 발행"
채널: https://www.youtube.com/@RAWDANCESUWON (수업 영상 약 40개, 제목 형식 `팝핑 | SUNGMI POPPING | 수원 로우 댄스 학원`)

## 샘플
- `short_SUNGMI_POPPING.mp4` (로컬만, 커밋 안 함): 팝핑 | SUNGMI POPPING (유튜브 --oo1D5pS0k, 드라이브 4K 원본 6.5~36.5초)
- 30초 · 1080x1920 · 선생님 따라가는 세로 자르기 · 앞 4초 원장님 스타일 제목(POPPING / SUNGMI) · 끝 2.5초 RAW 로고 · 원본 소리
- render-qa(qa_video.py): 문제 없음

## 만드는 순서
    python3 tools/yt-shorts/pick_highlight.py --video 수업.mp4 --len 30          # 소리 크기 + 움직임으로 30초 구간 자동 선택
    .venv/bin/python tools/class-reel/follow_yolo.py --video 수업.mp4 --start <start> --dur 30 --out 세로.mp4 --pick-x 0.5 --check 확인.jpg
    node tools/class-reel/add_title.js --video 세로.mp4 --title POPPING --name SUNGMI --at 0.3 --len 4 --outro 2.5 --out short.mp4
    python3 tools/video-kit/qa_video.py short.mp4

## 막힌 것 · 정할 것
- 클라우드에서 유튜브 다운로드는 막힘 (2026-12-06 확인: 목록은 보이지만 영상 받기는 "로봇 아님 로그인" 요구). → 원장님 맥에서 받아야 함.
- 업로드도 맥 Claude(유튜브 스튜디오 예약)만 가능.
- 상업 음원: 쇼츠는 막히거나 수익 제한될 수 있음 (원본 롱폼이 괜찮으면 대개 같음, 보장 못 함).
- 제목·설명은 발행 전 compliance-checker 검수.
