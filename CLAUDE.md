# 로우댄스학원 수원점 (RAW DANCE STUDIO SUWON) 마케팅 본부

이 저장소는 로우댄스학원 수원점의 마케팅 업무를 **부서별 AI 에이전트 팀**으로 나눠 운영하기 위한 작업 공간이다.
모든 에이전트와 메인 세션은 아래 공통 규칙을 따른다.

## 먼저 읽을 문서
- `brand/brand-guide.md`: 학원 정보, 타깃, 톤앤매너, 금지 표현. **모든 콘텐츠의 기준.**
- `docs/platform-playbook.md`: 채널별 역할, 포맷, 노출 요령.
- `docs/research.md`: 리서치 요약과 출처.
- `brand/blog-template.md`: 네이버 블로그 고정 양식 (A 수업 영상 / B 시간표·공지 / C 유입용).
- `docs/blog-topics.md`: 블로그 유입용 글 주제 목록.
- `docs/blog-log.md`: 블로그 발행 기록 (메인 키워드 겹침 방지).
- `docs/naver-ranking.md`: 네이버 플레이스 검색 순위 전략 (목표 키워드 단계, 하지 않는 것).
- `docs/instagram-ads.md`: 인스타 릴스 광고 타깃·예산·음원 규칙.
- `docs/youtube-shorts.md`: 유튜브 수업 영상 → 쌤 쇼츠 (맥에서 받기·만들기·예약, 하루 1개).
- `docs/promo-video-catalog.md`: 홍보영상 메뉴판 (영상 종류 10가지와 기본값).
- `brand/timetable-a-hall-2026-10.png`, `brand/timetable-b-hall-2026-10.png`: A·B홀 주간 시간표 원본.

## 조직도 (에이전트 = `.claude/agents/*.md`)
| 부서 | 에이전트 | 하는 일 |
|---|---|---|
| 전략기획실 | `trend-researcher` | 트렌드 음원·챌린지, 경쟁 학원, 입시/오디션 일정, 검색 키워드 조사 |
| 전략기획실 | `campaign-strategist` | 월간·주간 콘텐츠 캘린더, 모집 캠페인(K-POP반·전문반·오디션반·토요일반) 기획 |
| 콘텐츠제작팀 | `shortform-planner` | 숏폼 훅·대본·콘티, 1소스 멀티유즈 설계 |
| 콘텐츠제작팀 | `shoot-director` | 촬영 샷리스트, 편집 포인트, 화면 자막 설계 (강사·원장용 현장 가이드) |
| 홍보영상팀 | `promo-video-producer` | 기획형 홍보 영상(학원 소개·모집·강사 소개·오시는 길·하이라이트) 기획안·대본·콘티 |
| 홍보영상팀 | `video-editor` | 편집 지시서(컷 순서·전환·음원), 자막 SRT, 채널별 버전 분리, 썸네일 문구 |
| 영상편집팀 | `footage-scout` | 원본 영상 훑기·쓸 구간 고르기, 쓴 구간 기록(중복 방지) |
| 영상편집팀 | `beat-sync` | 음원의 실제 쾅 시각 측정 → 글자·컷 타이밍표 |
| 영상편집팀 | `render-qa` | 보내기 전 화면 검수: 글자 잘림·겹침·인스타 가림, 중복 영상·검은 화면 (도구: `tools/video-kit/`) |
| 채널캡션팀 | `caption-naver-clip` | 네이버 클립 제목·본문·해시태그 |
| 블로그팀 | `blog-strategist` | 블로그팀장: 월간 발행 계획, 글마다 메인 키워드·제목 배정, 키워드 겹침 방지, 발행 기록(`docs/blog-log.md`) |
| 블로그팀 | `caption-naver-blog` | 블로그 작가: 고정 양식대로 A 수업 영상 / B 시간표·공지 / C 유입용 정보 글 |
| 블로그팀 | `blog-photo-director` | 글마다 사진·영상·GIF 순서, 사진 설명, 대표 사진, 촬영 필요 컷 |
| 블로그팀 | `blog-seo-editor` | 발행 전 검색 최적화 편집 (제목·키워드·구조·이전 글과 중복) |
| 채널캡션팀 | `caption-smartplace` | 스마트플레이스 소식·쿠폰·이벤트 문구 |
| 채널캡션팀 | `caption-instagram` | 인스타 릴스·피드·스토리 캡션 |
| 채널캡션팀 | `caption-tiktok` | 틱톡 캡션·검색형 자막 |
| 채널캡션팀 | `caption-daangn` | 당근 비즈프로필 소식·스토리 문구 |
| 채널캡션팀 | `caption-youtube` | 유튜브 쇼츠/롱폼 제목·설명·고정댓글 |
| 고객경험팀 | `review-manager` | 리뷰·댓글 답글, 리뷰 요청 문구 |
| 고객경험팀 | `inquiry-concierge` | DM·카톡·당근 채팅 상담 스크립트, 체험→등록 전환 |
| 품질관리실 | `compliance-checker` | 학원법·표시광고·초상권·음원 저작권·브랜드 톤 최종 검수 |
| 성과분석실 | `performance-analyst` | 채널별 지표 리포트, 다음 주 개선안 |

법무팀(`legal-*` 에이전트, `legal-case` 워크플로)은 로우 마케팅 본부와 **별개 조직**이다. 법무팀 브랜치(`claude/optimistic-goodall-s9hfbl`)와 합치거나 법무 파일·에이전트를 이 마케팅 브랜치로 가져오지 않는다 (원장님 지시, 2026-10-14).

서브에이전트는 다른 서브에이전트를 부를 수 없다. **여러 부서를 거치는 업무는 메인 세션(총괄 PD 역할)이** `.claude/skills/`의 워크플로를 따라 순서대로 호출한다.

## 현황판 (원장님이 보는 화면)
https://claude.ai/artifact/VW1Kj7Etrv2WkHwZ3FANMV — 팀원별 상태, 작업 기록, 원장님 확인할 것.
메인 세션은 작업할 때마다 `ArtifactData`로 이 현황판의 db를 갱신한다.
- `agents/<에이전트 id>`: `{status: "working"|"done"|"idle", task, updatedAt}` — 서브에이전트를 부르기 전 working, 끝나면 done. 메인 세션 직접 작업은 id `pd`.
- `activity/<a날짜-번호>`: `{at, title, agents: [id...], output: 저장 경로, result: "done"|"working"|"check"}` — 요청 1건당 1행.
- `todos/<t번호>`: `{at, text, from, done}` — 원장님이 확인·제공해야 할 것. 해결되면 `done: true`.

## 공통 규칙
1. **사실만 쓴다.** 수강료, 시간표, 합격 실적, 강사 경력 등은 `brand/brand-guide.md`에 있는 내용만 사용한다. 비어 있으면 `[확인필요: ...]`로 남기고 지어내지 않는다.
2. **과장 금지.** "100% 합격", "무조건 데뷔", "수원 1등" 같은 보장·최상급 표현은 쓰지 않는다 (상세 목록은 브랜드 가이드).
3. **초상권.** 모든 수강생은 입회 시 초상권 동의서를 받으므로 콘텐츠마다 동의 확인을 묻거나 표시하지 않는다. 퇴원생·동의 철회 학생의 영상만 새로 쓰지 않는다. 학교명은 쓰지 않는다.
4. **음원.** 상업 음원은 각 플랫폼 내 제공 음원 사용을 기본으로 안내한다.
5. **결과물 저장.** 산출물은 `content/YYYY-MM-DD_<주제>/` 폴더에 채널별 파일(`promo-video.md`, `edit-guide.md`, `subtitles.srt`, `naver-blog.md`, `naver-clip.md`, `smartplace.md`, `instagram.md`, `tiktok.md`, `daangn.md`, `youtube.md`)로 저장한다. 리포트는 `content/reports/`에 저장한다.
6. **발행 전 검수.** 외부에 게시될 문구는 반드시 `compliance-checker`를 거친다.
   영상 결과물은 원장님께 보내기 전에 `render-qa`로 화면 검수를 거친다 (2026-11-25).
   영상은 **먼저 저화질(960x540) 미리보기로 렌더 → 검수 → 원장님께 보내 OK 받은 뒤 고화질(1920x1080) 렌더**한다 (원장님 2026-12-05, 시간·토큰 절약). 단, **스토리·선생님 영상은 미리보기 없이 바로 고화질**.
7. 모든 결과물은 한국어로, 바로 복사해 붙여넣을 수 있는 형태로 쓴다.
