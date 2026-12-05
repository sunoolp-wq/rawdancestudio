// 시즌 2 디자인 시안 10종 (I~R): 각 시안 = 시간표 스토리 · 선생님 영상 · 로비 태블릿 순위표 (순위 이름·점수는 지어낸 예시)
// node content/2026-12-06_season2-design-concepts/make.js [i j ...] → concept-i..r.png
const { launch } = require('../../tools/pw.js'); const fs = require('fs'), path = require('path');
const photo = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'kiry-frame.jpg')).toString('base64');
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '../../tools/daily-story/raw-logo.png')).toString('base64');
// 2027-01-04(월) 예시 = 12월 월요일 시간표
const CL = [['16:00', '17:00', '유아 K-POP', 'YUNI', 'A'], ['17:00', '18:00', '키즈 K-POP', 'YUNI', 'A'], ['18:00', '19:10', '취미 K-POP', 'YUNI', 'B'], ['19:40', '20:50', 'POPPING', 'SUNGMI', 'A'], ['20:50', '22:00', 'CHOREO', 'RAEKU', 'A']];
const RK = [['서하은', 312, 4], ['김도윤', 298, 4], ['박지안', 271, 3], ['이서아', 240, 3], ['최유나', 205, 2], ['정다온', 160, 0]];
const FAM = ['Anton', 'Black Han Sans', 'Do Hyeon', 'Jua', 'Gugi', 'Bebas Neue', 'Bangers', 'Teko:wght@500;700', 'Orbitron:wght@700;900', 'Russo One', 'Rubik Mono One',
  'Playfair Display:ital,wght@0,700;0,900;1,700', 'Gowun Batang:wght@700', 'Nanum Pen Script', 'DotGothic16', 'Noto Sans KR:wght@400;500;700;900', 'Montserrat:wght@600;800;900',
  'IBM Plex Mono:wght@500;700', 'Nanum Gothic Coding:wght@400;700', 'Bungee', 'Archivo Black', 'Sunflower:wght@500;700'];
const FONTS = `<link href="https://fonts.googleapis.com/css2?${FAM.map(f => 'family=' + f.replace(/ /g, '+')).join('&')}&display=swap" rel="stylesheet">`;
const shell = (t, css, title, sub, story, reel, board, dark = true) => `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>
*{margin:0;padding:0;box-sizing:border-box}body{width:1920px;height:1080px;overflow:hidden;position:relative;font-family:"Noto Sans KR",sans-serif;color:${dark ? '#f4f4f6' : '#16161a'}}
.hd{position:absolute;left:60px;top:46px;right:60px;display:flex;align-items:flex-end;gap:24px}.hd b{font-family:Montserrat;font-weight:800;font-size:18px;letter-spacing:.3em}.hd h1{font-size:44px;font-weight:900;line-height:1.05;margin-top:6px}.hd p{font-size:20px;opacity:.75;margin-left:auto;text-align:right;max-width:820px;line-height:1.45}
.s{position:absolute;top:170px;width:360px;height:640px;overflow:hidden;border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.3)}.s1{left:60px}.s2{left:450px}
.b{position:absolute;left:850px;top:170px;width:1010px;height:632px;overflow:hidden;border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.3)}
.lb{position:absolute;top:832px;font-family:Montserrat;font-weight:800;font-size:15px;letter-spacing:.24em;opacity:.6}
.ft{position:absolute;left:60px;bottom:40px;font-size:17px;opacity:.6}.ft2{position:absolute;right:60px;bottom:40px;font-size:15px;opacity:.45}
.ph{position:absolute;inset:0;background:url(${photo}) center/cover}
.abs{position:absolute}.flex{display:flex;align-items:center}
${css}</style></head><body class="${t}">
<div class="hd"><div><b>${title[0]}</b><h1>${title[1]}</h1></div><p>${sub}</p></div>
<div class="s s1">${story}</div><div class="s s2">${reel}</div><div class="b">${board}</div>
<div class="lb" style="left:60px">TODAY'S CLASS · 스토리</div><div class="lb" style="left:450px">선생님 영상 15초</div><div class="lb" style="left:850px">로비 태블릿 · 출석 순위표</div>
<div class="ft">${title[2]}</div><div class="ft2">순위 이름·점수는 예시</div></body></html>`;
const C = {};

// ───────── I. WINTER LIFT 스키장 리프트권 (겨울 시즌 2와 딱 맞음)
{
  const lv = ['<i class="lv g"></i>', '<i class="lv g"></i>', '<i class="lv bl"></i>', '<i class="lv dm"></i>', '<i class="lv dm"></i>'];
  C.i = shell('I', `
body.I{background:linear-gradient(160deg,#dfeaf5,#f7fbff 60%,#e9f0f7);color:#13233a}.I .hd p{opacity:.7}
.I .k{font-family:"Black Han Sans"}.I .m{font-family:Montserrat;font-weight:800}
.I .lv{display:inline-block;width:20px;height:20px;flex:none}.I .g{background:#1f9d55;border-radius:50%}.I .bl{background:#1d5fd6}.I .dm{background:#111;transform:rotate(45deg) scale(.8)}
.I .tag{background:#fff;border-radius:14px;box-shadow:0 6px 18px rgba(19,35,58,.15)}
.I .hole{position:absolute;top:14px;left:50%;margin-left:-14px;width:28px;height:10px;border-radius:6px;background:#dfeaf5}`,
    ['SEASON 2 시안 I', 'WINTER LIFT 스키장 리프트권', '눈 · 하늘색 · 리프트권 · 슬로프 난이도(●초급 ■중급 ◆상급) · 정상까지 오르기'],
    '1~2월 겨울 시즌에 딱 맞는 테마. 수업 = 오늘 여는 슬로프, 선생님 = 리프트권, 출석 순위 = 산 정상까지 누가 높이 올라갔나.',
    `<div class="abs" style="inset:0;background:linear-gradient(#bcd6ef,#f5f9fd 55%)"></div>
  <div class="abs" style="left:0;right:0;top:120px;height:160px;background:#fff;clip-path:polygon(0 100%,18% 40%,30% 62%,52% 0,70% 50%,82% 30%,100% 70%,100% 100%)"></div>
  <div class="abs" style="left:22px;top:22px;right:22px" ><div class="m" style="font-size:13px;letter-spacing:.3em;color:#3b5b80">RAW RESORT · SUWON</div>
    <div class="k" style="font-size:58px;line-height:1;margin-top:8px">월요일<span class="m" style="font-size:18px;margin-left:8px;color:#1d5fd6">01.04</span></div>
    <div class="m" style="font-size:14px;margin-top:6px;color:#3b5b80">❄ 오늘 열린 슬로프 5개 · 영하 3°</div></div>
  <div class="abs" style="left:18px;right:18px;top:236px">${CL.map((c, i) => `<div class="tag flex" style="height:64px;margin-bottom:10px;padding:0 14px;gap:12px">${lv[i]}
    <div style="flex:1"><div class="k" style="font-size:22px">${c[2]}</div><div class="m" style="font-size:12px;color:#5b7590">${c[3]} · ${c[4]}홀</div></div>
    <div class="m" style="font-size:22px">${c[0]}</div></div>`).join('')}</div>
  <div class="abs m" style="left:0;right:0;bottom:16px;text-align:center;font-size:11px;letter-spacing:.2em;color:#3b5b80">● 초급  ■ 중급  ◆ 상급</div>`,
    `<div class="ph"></div><div class="abs" style="left:0;right:0;top:0;height:120px;background:linear-gradient(rgba(255,255,255,.55),transparent)"></div>
  <div class="abs" style="left:150px;top:-10px;width:4px;height:120px;background:#13233a"></div>
  <div class="tag abs" style="left:40px;right:40px;top:96px;padding:30px 18px 16px;text-align:center"><div class="hole"></div>
    <div class="m" style="font-size:12px;letter-spacing:.3em;color:#1d5fd6">1-DAY LIFT PASS</div><div class="k" style="font-size:44px;line-height:1.1">KIRY</div>
    <div class="flex" style="justify-content:center;gap:8px;margin-top:4px"><i class="lv dm"></i><span class="m" style="font-size:15px">JAZZ · 상급</span></div>
    <div class="m" style="margin-top:10px;font-size:13px;color:#3b5b80">수 20:50 · A홀</div>
    <div style="margin:12px auto 0;width:150px;height:26px;background:repeating-linear-gradient(90deg,#13233a 0 2px,transparent 2px 4px,#13233a 4px 7px,transparent 7px 9px)"></div></div>`,
    `<div class="abs" style="inset:0;background:linear-gradient(#a9c9ea,#eef5fc)"></div>
  <div class="abs" style="left:0;right:0;bottom:0;height:520px;background:#fff;clip-path:polygon(0 100%,0 80%,20% 55%,34% 66%,58% 2%,76% 40%,88% 30%,100% 52%,100% 100%)"></div>
  <div class="abs" style="left:0;right:0;bottom:0;height:520px;background:#d9e7f5;clip-path:polygon(58% 2%,64% 20%,60% 30%,66% 46%,56% 60%,62% 100%,52% 100%,50% 60%,54% 40%)"></div>
  <div class="abs k" style="left:36px;top:26px;font-size:42px">SEASON 2 · 정상까지</div><div class="abs m" style="right:36px;top:38px;font-size:20px;color:#1d5fd6">하산까지 D-21</div>
  ${RK.map((r, i) => { const pos = [[560, 120], [700, 260], [400, 270], [250, 390], [820, 330], [120, 470]][i];
      return `<div class="abs tag flex" style="left:${pos[0]}px;top:${pos[1]}px;padding:8px 14px;gap:8px">${i === 0 ? '🚩' : '⛷️'}<span class="k" style="font-size:${i ? 22 : 30}px">${r[0]}</span><span class="m" style="font-size:15px;color:#1d5fd6">${r[1]}m</span></div>`; }).join('')}
  <div class="abs k flex" style="left:0;right:0;bottom:0;height:52px;justify-content:center;background:#13233a;color:#fff;font-size:20px">🎿 내 이름을 눌러 리프트 탑승 (출석 · 연습 · 운동 · 일지)</div>`, false);
}

// ───────── J. FIGHT NIGHT 대진 포스터
{
  C.j = shell('J', `
body.J{background:#0d0b0b}.J .bb{font-family:"Bebas Neue"}.J .k{font-family:"Black Han Sans"}.J .gold{color:#e8b33d}
.J .red{background:#c8141e}.J .grain{background:radial-gradient(circle at 50% 30%,#3a0d10,#0d0b0b 70%)}`,
    ['SEASON 2 시안 J', 'FIGHT NIGHT 대진 포스터', '검정 · 빨강 · 금색 · 굵은 영문 · VS · 챔피언 벨트 · 링 조명'],
    '복싱 경기 포스터처럼 세고 멋있게. 수업 = 오늘의 매치, 선생님 = 레드 코너 선수 소개, 출석 1위 = 챔피언 벨트. 전문반·오디션반 분위기와 잘 맞음.',
    `<div class="abs grain" style="inset:0"></div>
  <div class="abs" style="left:0;right:0;top:20px;text-align:center"><div class="bb gold" style="font-size:20px;letter-spacing:.4em">RAW DANCE SUWON PRESENTS</div>
    <div class="bb" style="font-size:96px;line-height:.9;margin-top:6px">MONDAY</div><div class="bb red" style="display:inline-block;padding:2px 14px;font-size:24px;letter-spacing:.2em">FIGHT NIGHT · 01.04</div></div>
  <div class="abs" style="left:20px;right:20px;top:220px">${CL.map((c, i) => `<div class="flex" style="height:72px;border-bottom:1px solid #3a2a2a;gap:12px">
    <span class="bb gold" style="font-size:16px;width:52px">BOUT ${i + 1}</span><div style="flex:1"><div class="k" style="font-size:23px">${c[2]}</div><div class="bb" style="font-size:16px;letter-spacing:.1em;opacity:.7">VS ${c[3]} · ${c[4]} HALL</div></div><span class="bb" style="font-size:30px">${c[0]}</span></div>`).join('')}</div>
  <div class="abs bb gold" style="left:0;right:0;bottom:18px;text-align:center;font-size:18px;letter-spacing:.3em">★ MAIN EVENT 20:50 ★</div>`,
    `<div class="ph" style="filter:contrast(1.15) saturate(.7)"></div><div class="abs" style="inset:0;background:linear-gradient(transparent 45%,#0d0b0b 92%)"></div>
  <div class="abs bb" style="left:18px;top:16px;font-size:16px;letter-spacing:.3em;background:#c8141e;padding:2px 10px">RED CORNER</div>
  <div class="abs" style="left:18px;right:18px;bottom:26px"><div class="bb gold" style="font-size:18px;letter-spacing:.3em">THE JAZZ QUEEN</div>
    <div class="bb" style="font-size:96px;line-height:.85">KIRY</div><div class="flex" style="gap:8px;margin-top:8px"><span class="bb red" style="padding:2px 10px;font-size:20px">WED 20:50</span><span class="bb" style="font-size:20px;border:2px solid #e8b33d;padding:0 10px;color:#e8b33d">A HALL</span></div></div>`,
    `<div class="abs grain" style="inset:0"></div><div class="abs red" style="left:0;right:0;top:0;height:8px"></div>
  <div class="abs" style="left:40px;top:28px"><div class="bb gold" style="font-size:22px;letter-spacing:.4em">SEASON 2 · RAW CHAMPIONSHIP</div><div class="bb" style="font-size:64px;line-height:1">OFFICIAL RANKINGS</div></div>
  <div class="abs bb" style="right:40px;top:40px;font-size:26px;background:#c8141e;padding:4px 14px">FINAL BELL D-21</div>
  <div class="abs" style="left:40px;top:150px;width:390px;height:400px;border:3px solid #e8b33d;background:linear-gradient(#2a0a0c,#120909);text-align:center;padding-top:26px">
    <div class="bb gold" style="font-size:26px;letter-spacing:.3em">CHAMPION</div><div style="font-size:96px;line-height:1.2">🏆</div>
    <div class="k" style="font-size:54px">${RK[0][0]}</div><div class="bb" style="font-size:34px;margin-top:6px">${RK[0][1]} PTS · ${RK[0][2]} WIN STREAK</div></div>
  <div class="abs" style="left:470px;right:40px;top:150px">${RK.slice(1).map((r, i) => `<div class="flex" style="height:78px;border-bottom:1px solid #3a2a2a;gap:16px">
    <span class="bb gold" style="font-size:22px;width:120px">#${i + 2} CONTENDER</span><span class="k" style="font-size:32px;flex:1">${r[0]}</span><span class="bb" style="font-size:34px">${r[1]}</span></div>`).join('')}</div>
  <div class="abs k flex red" style="left:0;right:0;bottom:0;height:52px;justify-content:center;font-size:20px">🥊 내 이름을 눌러 링에 오르기 (출석 체크)</div>`);
}

// ───────── K. GRAND PRIX 레이싱
{
  const chk = 'repeating-conic-gradient(#111 0 25%,#fff 0 50%) 0 0/22px 22px';
  C.k = shell('K', `
body.K{background:#15161a}.K .t{font-family:Teko;font-weight:700}.K .o{font-family:Orbitron;font-weight:900}.K .k{font-family:"Black Han Sans"}
.K .tw{background:#1d1f25;border-left:6px solid #e10600}.K .pos{background:#fff;color:#111;font-family:Orbitron;font-weight:900;display:inline-flex;align-items:center;justify-content:center}`,
    ['SEASON 2 시안 K', 'GRAND PRIX 레이싱', '체커기 · 빨강 · 타이밍 타워 · 랩 · 피트 · 시상대'],
    '레이싱 중계 화면처럼 빠르고 스포티하게. 수업 = 오늘의 레이스(LAP), 선생님 = 드라이버 소개, 출석 순위 = 타이밍 타워(1위와 점수 차 +14 표시).',
    `<div class="abs" style="left:0;right:0;top:0;height:22px;background:${chk}"></div>
  <div class="abs" style="left:22px;right:22px;top:46px"><div class="o" style="font-size:13px;letter-spacing:.3em;color:#e10600">RAW GRAND PRIX · ROUND 01.04</div>
    <div class="t" style="font-size:96px;line-height:.85;margin-top:8px">MONDAY</div><div class="t" style="font-size:24px;opacity:.7">5 RACES · TRACK SUWON</div></div>
  <div class="abs" style="left:22px;right:22px;top:228px">${CL.map((c, i) => `<div class="tw flex" style="height:62px;margin-bottom:10px;padding:0 14px;gap:12px">
    <span class="t" style="font-size:16px;color:#e10600;width:40px">LAP ${i + 1}</span><div style="flex:1"><div class="k" style="font-size:21px">${c[2]}</div><div class="t" style="font-size:16px;opacity:.7">${c[3]} · PIT ${c[4]}</div></div><span class="t" style="font-size:32px">${c[0]}</span></div>`).join('')}</div>
  <div class="abs" style="left:0;right:0;bottom:0;height:22px;background:${chk}"></div>`,
    `<div class="ph"></div>
  <div class="abs" style="left:14px;top:20px;width:150px"><div class="o" style="background:#e10600;font-size:12px;padding:4px 8px;letter-spacing:.2em">LAP 15 / 15</div>
    ${['KIRY', 'J', 'NOFF'].map((n, i) => `<div class="flex" style="background:rgba(20,20,24,.88);height:30px;gap:8px;padding-right:8px"><span class="pos" style="width:28px;height:30px;font-size:13px">${i + 1}</span><span class="t" style="font-size:20px;flex:1">${n}</span><span class="t" style="font-size:15px;opacity:.7">${i ? '+' + (i * 0.8).toFixed(1) : 'LEADER'}</span></div>`).join('')}</div>
  <div class="abs" style="left:0;right:0;bottom:30px;background:linear-gradient(90deg,#e10600 0 10px,rgba(20,20,24,.92) 10px);padding:12px 18px"><div class="t" style="font-size:16px;color:#ff6b62;letter-spacing:.2em">DRIVER · JAZZ</div>
    <div class="flex" style="gap:12px"><span class="t" style="font-size:64px;line-height:.9">KIRY</span><span class="o" style="font-size:40px;color:#e10600">#2050</span></div><div class="t" style="font-size:20px;opacity:.8">WED 20:50 · PIT A</div></div>`,
    `<div class="abs" style="left:0;right:0;top:0;height:22px;background:${chk}"></div>
  <div class="abs" style="left:36px;top:46px"><div class="o" style="font-size:16px;color:#e10600;letter-spacing:.3em">SEASON 2 · LIVE TIMING</div><div class="t" style="font-size:72px;line-height:.9">RAW GRAND PRIX</div></div>
  <div class="abs o" style="right:36px;top:56px;font-size:24px;background:#e10600;padding:6px 14px">FINAL LAP D-21</div>
  <div class="abs" style="left:36px;top:170px;width:520px">${RK.map((r, i) => `<div class="flex" style="height:62px;margin-bottom:6px;background:#1d1f25;gap:14px;padding-right:16px;${i === 0 ? 'border-left:6px solid #e10600' : 'border-left:6px solid #444'}">
    <span class="pos" style="width:54px;height:62px;font-size:24px">${i + 1}</span><span class="k" style="font-size:26px;flex:1">${r[0]}</span><span class="t" style="font-size:26px;opacity:.75">${i ? '+' + (RK[0][1] - r[1]) : r[1] + ' PTS'}</span></div>`).join('')}</div>
  <div class="abs" style="left:600px;right:36px;top:200px;height:330px;display:flex;align-items:flex-end;gap:12px">
    ${[[1, 220, '#c0c0c0'], [0, 290, '#e10600'], [2, 170, '#b87333']].map(([i, h, col]) => `<div style="flex:1;text-align:center"><div class="k" style="font-size:24px">${RK[i][0]}</div><div style="height:${h}px;background:${col};margin-top:8px;display:flex;align-items:flex-start;justify-content:center;padding-top:10px"><span class="o" style="font-size:48px">${i + 1}</span></div></div>`).join('')}</div>
  <div class="abs k flex" style="left:0;right:0;bottom:0;height:52px;justify-content:center;background:#e10600;font-size:20px">🏁 내 이름을 눌러 피트 인 (출석 체크)</div>`);
}

// ───────── L. TRADING CARD 트레이딩 카드
{
  const holo = 'linear-gradient(125deg,#ff9ad5,#9ad0ff 25%,#c9a6ff 45%,#9dffd6 65%,#ffe49a 85%,#ff9ad5)';
  const card = (inner, w, h, extra = '') => `<div style="width:${w}px;height:${h}px;border-radius:14px;padding:6px;background:${holo};box-shadow:0 8px 22px rgba(0,0,0,.35);${extra}"><div style="width:100%;height:100%;border-radius:10px;background:#16131f;overflow:hidden;position:relative">${inner}</div></div>`;
  C.l = shell('L', `
body.L{background:radial-gradient(circle at 30% 20%,#2b2140,#0f0c17 70%)}.L .k{font-family:Jua}.L .r{font-family:"Russo One"}.L .holo{background:${holo};-webkit-background-clip:text;color:transparent}`,
    ['SEASON 2 시안 L', 'TRADING CARD 트레이딩 카드', '홀로그램 테두리 · 카드 등급(★ SR/UR) · 능력치 · 카드 모으기'],
    '포켓몬·아이돌 포토카드처럼 "모으는 재미". 선생님 = 레어 카드(능력치), 수업 = 오늘의 덱, 출석 순위 = 카드 컬렉션 랭킹. 키즈·청소년 반응 기대.',
    `<div class="abs" style="left:22px;top:24px"><div class="r holo" style="font-size:16px;letter-spacing:.2em">RAW CARD · TODAY'S DECK</div><div class="k" style="font-size:60px;line-height:1.1">월요일 덱</div><div class="r" style="font-size:16px;opacity:.7">01.04 · 5 CARDS</div></div>
  <div class="abs" style="left:18px;right:18px;top:170px">${CL.map((c, i) => `<div style="margin-bottom:10px">${card(`<div class="flex" style="height:100%;padding:0 12px;gap:10px"><span class="r" style="font-size:12px;color:#ffe49a;width:36px">${['R', 'R', 'R', 'SR', 'UR'][i]}</span><div style="flex:1"><div class="k" style="font-size:22px">${c[2]}</div><div class="r" style="font-size:12px;opacity:.7">${c[3]} · ${c[4]}홀</div></div><span class="r" style="font-size:22px">${c[0]}</span></div>`, 324, 74)}</div>`).join('')}</div>`,
    `<div class="abs" style="inset:0;background:#0f0c17"></div><div class="abs" style="left:22px;top:34px">${card(`<div class="ph" style="bottom:170px"></div>
    <div class="abs flex" style="left:10px;right:10px;top:8px;justify-content:space-between"><span class="r" style="font-size:14px;background:#16131f;padding:2px 8px;border-radius:6px">JAZZ</span><span class="r holo" style="font-size:20px">★★★★ UR</span></div>
    <div class="abs" style="left:14px;right:14px;bottom:12px"><div class="k" style="font-size:40px;line-height:1">KIRY 키리</div>
      ${[['FLOW', 98], ['GROOVE', 94], ['SMILE', 90]].map(s => `<div class="flex" style="gap:8px;margin-top:6px"><span class="r" style="font-size:12px;width:62px;opacity:.8">${s[0]}</span><div style="flex:1;height:8px;background:#2c2640;border-radius:4px"><div style="width:${s[1]}%;height:100%;background:${holo};border-radius:4px"></div></div><span class="r" style="font-size:12px">${s[1]}</span></div>`).join('')}
      <div class="r" style="font-size:13px;margin-top:8px;color:#ffe49a">SKILL · 수 20:50 A홀 소환</div></div>`, 316, 560)}</div>`,
    `<div class="abs" style="left:36px;top:26px"><div class="r holo" style="font-size:18px;letter-spacing:.25em">SEASON 2 · COLLECTION RANK</div><div class="k" style="font-size:52px">카드 컬렉션 순위</div></div>
  <div class="abs r" style="right:36px;top:44px;font-size:20px;opacity:.8">마감 D-21</div>
  <div class="abs flex" style="left:36px;top:150px;gap:20px;align-items:flex-end">${[1, 0, 2].map(i => card(`<div class="abs" style="inset:0;background:radial-gradient(circle at 50% 35%,#3c2f63,#16131f 70%)"></div>
    <div class="abs" style="left:0;right:0;top:${i ? 26 : 34}px;text-align:center;font-size:${i ? 60 : 84}px">${['👑', '🥈', '🥉'][i]}</div>
    <div class="abs" style="left:0;right:0;bottom:${i ? 20 : 30}px;text-align:center"><div class="r holo" style="font-size:16px">${['UR', 'SR', 'SR'][i]} · No.${i + 1}</div><div class="k" style="font-size:${i ? 30 : 40}px">${RK[i][0]}</div><div class="r" style="font-size:${i ? 18 : 22}px">${RK[i][1]} 장</div></div>`, i ? 180 : 220, i ? 270 : 330)).join('')}</div>
  <div class="abs" style="left:700px;right:36px;top:160px">${RK.slice(3).map((r, i) => `<div class="flex" style="height:72px;border-bottom:1px solid #2c2640;gap:14px"><span class="r" style="font-size:24px;width:30px">${i + 4}</span><span class="k" style="font-size:26px;flex:1">${r[0]}</span><span class="r" style="font-size:20px">${r[1]}장</span></div>`).join('')}</div>
  <div class="abs k flex" style="left:0;right:0;bottom:0;height:52px;justify-content:center;background:${holo};color:#16131f;font-size:22px">🃏 내 이름을 눌러 오늘 카드 받기 (출석)</div>`);
}

// ───────── M. AIRPORT 출발 전광판 · 탑승권
{
  const flap = (s, w = 26, fs = 22) => [...s].map(ch => `<span class="fl" style="width:${w}px;font-size:${fs}px">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
  C.m = shell('M', `
body.M{background:#101418}.M .fl{display:inline-flex;align-items:center;justify-content:center;height:1.45em;margin-right:2px;background:#1c2228;color:#ffd23f;font-family:"IBM Plex Mono";font-weight:700;border-radius:3px;position:relative}
.M .fl:after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:#0b0e11}.M .k{font-family:"Black Han Sans"}.M .m{font-family:"IBM Plex Mono";font-weight:700}
.M .bp{background:#fff;color:#16161a;border-radius:14px}`,
    ['SEASON 2 시안 M', 'AIRPORT 출발 전광판 · 탑승권', '검정 전광판 · 노란 글자가 촤라락 · 게이트 = 홀 · 탑승권 · 마일리지'],
    '공항 출발 전광판처럼 수업 시간이 촤라락 바뀌는 느낌. 선생님 = 탑승권(목적지 JAZZ), 출석 = 마일리지 적립, 1~3위 = 퍼스트·비즈니스 클래스.',
    `<div class="abs" style="inset:0;background:#0b0e11"></div>
  <div class="abs" style="left:18px;right:18px;top:24px"><div class="flex" style="gap:10px"><span style="font-size:34px">🛫</span><span class="k" style="font-size:52px;color:#ffd23f;line-height:1">출발</span><span class="m" style="font-size:20px;color:#ffd23f;margin-top:14px">DEPARTURES</span></div>
    <div class="m" style="font-size:14px;opacity:.7;margin-top:4px">RAW SUWON · 2027.01.04 MON</div></div>
  <div class="abs m" style="left:18px;right:18px;top:138px;font-size:11px;opacity:.6;display:flex"><span style="width:70px">TIME</span><span style="flex:1">DESTINATION</span><span style="width:40px">GATE</span></div>
  <div class="abs" style="left:18px;right:18px;top:164px">${CL.map((c, i) => `<div style="margin-bottom:22px"><div class="flex">${flap(c[0], 13, 18)}<span style="width:8px"></span><span class="k" style="flex:1;font-size:20px;color:#ffd23f">${c[2]}</span>${flap(c[4], 22, 18)}</div>
    <div class="m" style="font-size:12px;margin-top:3px;color:${i === 0 ? '#3fe07a' : '#9aa4ae'}">${i === 0 ? '● BOARDING' : 'ON TIME'} · ${c[3]}</div></div>`).join('')}</div>`,
    `<div class="ph"></div><div class="bp abs" style="left:16px;right:16px;bottom:26px;overflow:hidden">
    <div class="flex" style="background:#16161a;color:#ffd23f;padding:8px 14px;justify-content:space-between"><span class="m" style="font-size:13px">BOARDING PASS</span><span class="m" style="font-size:13px">RW 2050</span></div>
    <div class="flex" style="padding:12px 14px;gap:12px"><div><div class="m" style="font-size:11px;color:#888">FROM</div><div class="m" style="font-size:30px">SWN</div></div><span style="font-size:24px">✈</span>
      <div><div class="m" style="font-size:11px;color:#888">TO</div><div class="m" style="font-size:30px">JAZZ</div></div></div>
    <div class="flex" style="padding:0 14px 12px;gap:18px"><div><div class="m" style="font-size:10px;color:#888">CAPTAIN</div><div class="k" style="font-size:26px">KIRY</div></div><div><div class="m" style="font-size:10px;color:#888">DEPART</div><div class="m" style="font-size:18px">WED 20:50</div></div><div><div class="m" style="font-size:10px;color:#888">GATE</div><div class="m" style="font-size:18px">A</div></div></div></div>`,
    `<div class="abs" style="inset:0;background:#0b0e11"></div>
  <div class="abs flex" style="left:36px;top:30px;gap:14px"><span style="font-size:40px">✈️</span><span class="k" style="font-size:46px;color:#ffd23f">RAW 마일리지 · SEASON 2</span></div>
  <div class="abs m" style="right:36px;top:46px;font-size:20px;color:#3fe07a">FINAL CALL D-21</div>
  <div class="abs m flex" style="left:36px;right:36px;top:120px;font-size:13px;opacity:.6"><span style="width:90px">RANK</span><span style="width:360px">PASSENGER</span><span style="width:240px">CLASS</span><span>MILES</span></div>
  <div class="abs" style="left:36px;right:36px;top:146px">${RK.map((r, i) => `<div class="flex" style="height:66px;gap:0;border-bottom:1px solid #1c2228"><span style="width:90px">${flap(String(i + 1).padStart(2, '0'), 30, 24)}</span>
    <span class="k" style="width:360px;font-size:30px;color:${i < 3 ? '#ffd23f' : '#e8e8e8'}">${r[0]}</span><span class="m" style="width:240px;font-size:18px;color:${['#ffd23f', '#9ad0ff', '#9ad0ff', '#9aa4ae', '#9aa4ae', '#9aa4ae'][i]}">${['FIRST', 'BUSINESS', 'BUSINESS', 'ECONOMY', 'ECONOMY', 'ECONOMY'][i]}</span><span>${flap(String(r[1] * 10).padStart(5, ' '), 26, 22)}</span></div>`).join('')}</div>
  <div class="abs k flex" style="left:0;right:0;bottom:0;height:52px;justify-content:center;background:#ffd23f;color:#16161a;font-size:20px">🛂 내 이름을 눌러 체크인 (출석 · 연습 · 운동 · 일지)</div>`);
}

// ───────── N. COMIC 만화 · 웹툰
{
  const dots = 'radial-gradient(#0002 1.6px,transparent 1.8px) 0 0/9px 9px';
  C.n = shell('N', `
body.N{background:#fff6d6;color:#111}.N .bg{font-family:Bangers;letter-spacing:.04em}.N .k{font-family:"Black Han Sans"}
.N .pn{background:#fff;border:4px solid #111;box-shadow:6px 6px 0 #111}.N .bub{background:#fff;border:3px solid #111;border-radius:24px;position:relative;padding:8px 14px}
.N .boom{clip-path:polygon(50% 0,61% 22%,85% 8%,78% 34%,100% 42%,80% 58%,94% 82%,68% 76%,58% 100%,46% 78%,22% 94%,26% 68%,0 58%,20% 42%,6% 18%,32% 24%)}`,
    ['SEASON 2 시안 N', 'COMIC 만화 · 웹툰', '노랑 · 굵은 검정 테두리 · 망점 · 말풍선 · 쾅! 효과 글자'],
    '만화책 한 장면처럼 귀엽고 시끄럽게. 수업 = 오늘의 에피소드 컷, 선생님 = 주인공 등장 컷 + 말풍선, 출석 1위 = 표지 주인공. 키즈·학부모 모두 친근.',
    `<div class="abs" style="inset:0;background:#ffe14d"></div><div class="abs" style="inset:0;background:${dots}"></div>
  <div class="abs pn" style="left:16px;right:16px;top:16px;height:120px;padding:10px 14px;background:#ff4d6d;color:#fff"><div class="bg" style="font-size:22px">RAW COMICS · EP.0104</div><div class="k" style="font-size:52px;line-height:1">월요일 편!</div></div>
  <div class="abs" style="left:16px;right:16px;top:156px">${CL.map((c, i) => `<div class="pn flex" style="height:70px;margin-bottom:12px;padding:0 12px;gap:10px;${i === 4 ? 'background:#3ec1ff' : ''}"><span class="bg" style="font-size:28px;width:70px">${c[0]}</span><div style="flex:1"><div class="k" style="font-size:22px">${c[2]}</div><div class="bg" style="font-size:15px">${c[3]} · ${c[4]} HALL</div></div></div>`).join('')}</div>`,
    `<div class="ph" style="filter:contrast(1.1) saturate(1.2)"></div><div class="abs" style="inset:0;background:${dots};mix-blend-mode:multiply"></div><div class="abs" style="inset:0;border:8px solid #111"></div>
  <div class="abs boom flex" style="right:6px;top:30px;width:150px;height:150px;background:#ffe14d;justify-content:center"><span class="bg" style="font-size:38px;transform:rotate(-8deg)">JAZZ!</span></div>
  <div class="abs bub" style="left:20px;top:40px;max-width:190px"><span class="k" style="font-size:20px">수요일 8시 50분에 만나!</span></div>
  <div class="abs pn" style="left:20px;right:20px;bottom:24px;padding:8px 12px;background:#ffe14d"><div class="bg" style="font-size:16px">MEET THE HERO</div><div class="k" style="font-size:40px;line-height:1">키리 KIRY</div><div class="bg" style="font-size:18px">JAZZ · WED 20:50 · A HALL</div></div>`,
    `<div class="abs" style="inset:0;background:#fff6d6"></div><div class="abs" style="inset:0;background:${dots}"></div>
  <div class="abs pn" style="left:30px;top:24px;right:30px;height:90px;padding:10px 20px;background:#111;color:#ffe14d" ><div class="flex" style="height:100%;justify-content:space-between"><span class="bg" style="font-size:52px">RAW COMICS · SEASON 2</span><span class="k" style="font-size:24px;color:#fff">완결까지 D-21</span></div></div>
  <div class="abs pn" style="left:30px;top:140px;width:420px;height:400px;background:#ff4d6d;color:#fff;padding:20px">
    <div class="boom abs flex" style="right:-30px;top:-30px;width:140px;height:140px;background:#ffe14d;justify-content:center;color:#111"><span class="bg" style="font-size:40px">1위!</span></div>
    <div class="bg" style="font-size:24px">THIS WEEK'S COVER</div><div style="font-size:120px;line-height:1.3">🦸</div><div class="k" style="font-size:56px">${RK[0][0]}</div><div class="bg" style="font-size:34px">${RK[0][1]} POINTS · COMBO x${RK[0][2]}</div></div>
  <div class="abs" style="left:490px;right:30px;top:140px">${RK.slice(1).map((r, i) => `<div class="pn flex" style="height:64px;margin-bottom:14px;padding:0 16px;gap:14px;${i === 0 ? 'background:#3ec1ff' : ''}"><span class="bg" style="font-size:34px;width:40px">${i + 2}</span><span class="k" style="font-size:28px;flex:1">${r[0]}</span><span class="bg" style="font-size:28px">${r[1]}</span></div>`).join('')}</div>
  <div class="abs k flex" style="left:0;right:0;bottom:0;height:52px;justify-content:center;background:#111;color:#ffe14d;font-size:20px">💥 내 이름을 눌러 이번 화 출석 도장!</div>`, false);
}

// ───────── O. STREAMING 오리지널 TOP 10
{
  C.o = shell('O', `
body.O{background:#0b0b0c}.O .k{font-family:"Black Han Sans"}.O .bb{font-family:"Bebas Neue"}.O .red{color:#e50914}
.O .num{font-family:"Archivo Black";color:#0b0b0c;-webkit-text-stroke:4px #6d6d72;line-height:.8}.O .pst{border-radius:6px;overflow:hidden;position:relative}`,
    ['SEASON 2 시안 O', 'STREAMING 오리지널 · TOP 순위', '검정 · 빨강 · 큰 숫자 순위 · "RAW 오리지널" · 새 에피소드 · 재생 버튼'],
    'OTT 앱 화면처럼 세련되고 누구나 익숙한 구성. 수업 = 오늘 공개 에피소드, 선생님 = 시리즈 포스터, 출석 순위 = "오늘의 TOP 5" 큰 숫자. 성인반 반응 기대.',
    `<div class="abs" style="left:20px;top:22px"><div class="bb red" style="font-size:26px;letter-spacing:.1em">RAW ORIGINAL</div><div class="k" style="font-size:42px;line-height:1.1">오늘 공개<br>월요일 5편</div><div class="bb" style="font-size:18px;opacity:.6">2027.01.04 · NEW EPISODES</div></div>
  <div class="abs" style="left:20px;right:20px;top:190px">${CL.map((c, i) => `<div class="flex" style="height:74px;margin-bottom:10px;gap:12px"><div class="pst" style="width:110px;height:74px;background:linear-gradient(135deg,${['#3b2a6b', '#22507a', '#5a2a4a', '#7a2a1a', '#e50914'][i]},#111)"><span class="bb abs" style="left:8px;bottom:4px;font-size:18px">${c[3]}</span><span class="bb abs red" style="right:6px;top:4px;font-size:14px;${i === 4 ? 'color:#fff' : ''}">EP.${i + 1}</span></div>
    <div style="flex:1"><div class="k" style="font-size:21px">${c[2]}</div><div class="bb" style="font-size:16px;opacity:.6">${c[0]} – ${c[1]} · ${c[4]} HALL</div></div></div>`).join('')}</div>`,
    `<div class="ph"></div><div class="abs" style="inset:0;background:linear-gradient(transparent 40%,#0b0b0c 88%)"></div>
  <div class="abs bb red" style="left:18px;top:16px;font-size:22px;letter-spacing:.1em">RAW <span style="color:#fff">ORIGINAL SERIES</span></div>
  <div class="abs" style="left:18px;right:18px;bottom:28px"><div class="bb" style="font-size:96px;line-height:.85">KIRY</div><div class="k" style="font-size:20px;margin-top:6px">수요일의 재즈 · 새 에피소드</div>
    <div class="bb" style="font-size:18px;opacity:.75;margin-top:4px">WED 20:50 · A HALL · JAZZ</div>
    <div class="flex" style="gap:10px;margin-top:12px"><span class="k" style="background:#fff;color:#111;padding:6px 16px;border-radius:4px;font-size:18px">▶ 재생</span><span class="k" style="background:#ffffff33;padding:6px 16px;border-radius:4px;font-size:18px">＋ 체험 신청</span></div>
    <div style="height:4px;background:#444;margin-top:14px"><div style="width:62%;height:100%;background:#e50914"></div></div></div>`,
    `<div class="abs" style="left:40px;top:30px"><div class="bb red" style="font-size:26px;letter-spacing:.1em">RAW ORIGINAL · SEASON 2</div><div class="k" style="font-size:54px">오늘의 출석 TOP 5</div></div>
  <div class="abs bb" style="right:40px;top:50px;font-size:24px;opacity:.7">시즌 종료 D-21</div>
  <div class="abs flex" style="left:24px;right:24px;top:180px;gap:10px;justify-content:center">${RK.slice(0, 5).map((r, i) => `<div class="flex" style="flex:none;align-items:flex-end;height:330px"><span class="num" style="font-size:140px;margin-right:-16px;z-index:0">${i + 1}</span>
    <div class="pst" style="width:92px;height:230px;z-index:1;flex:none;background:linear-gradient(160deg,${['#e50914', '#3b2a6b', '#22507a', '#5a2a4a', '#2a5a3a'][i]},#111)"><span class="bb abs red" style="left:8px;top:6px;font-size:16px;${i === 0 ? 'color:#fff' : ''}">R</span>
      <div class="abs" style="left:8px;right:8px;bottom:10px"><div class="k" style="font-size:22px">${r[0]}</div><div class="bb" style="font-size:18px;opacity:.8">${r[1]} P</div></div>${i === 0 ? '<span class="k abs" style="right:6px;top:6px;background:#e50914;font-size:12px;padding:2px 6px">NEW 1위</span>' : ''}</div></div>`).join('')}</div>
  <div class="abs k flex" style="left:0;right:0;bottom:0;height:52px;justify-content:center;background:#e50914;font-size:20px">▶ 내 이름을 눌러 오늘 회차 시청 (출석)</div>`);
}

// ───────── P. Y2K 미니홈피
{
  C.p = shell('P', `
body.P{background:#cfe3f2;color:#333}.P .k{font-family:Sunflower;font-weight:700}.P .d{font-family:DotGothic16}.P .win{background:#fff;border:1px solid #9fb6c8;border-radius:10px}
.P .tab{display:inline-block;background:#fff;border:1px solid #9fb6c8;border-bottom:none;border-radius:6px 6px 0 0;padding:2px 10px;font-size:12px;margin-right:2px}
.P .blue{color:#2a7ab9}.P .orange{color:#f27b1f}.P .dash{border-top:1px dashed #b9c9d6}`,
    ['SEASON 2 시안 P', 'Y2K 미니홈피', '하늘색 · 점선 · 작은 글씨 · TODAY/TOTAL 방문자 · BGM · 방명록 · 일촌평'],
    '2000년대 미니홈피 감성. 학부모·성인반은 추억, 아이들은 신기한 레트로. 수업 = 오늘의 다이어리, 선생님 = 쌤 미니홈피, 출석 = 방문자 TODAY 순위.',
    `<div class="abs" style="inset:0;background:repeating-linear-gradient(0deg,#cfe3f2 0 6px,#d8e9f6 6px 12px)"></div>
  <div class="abs win" style="left:14px;right:14px;top:14px;bottom:14px;padding:12px">
    <div class="d" style="font-size:12px"><span class="orange">TODAY 6</span> | TOTAL 2027</div>
    <div class="k blue" style="font-size:26px;margin-top:6px">로우댄스 수원 ♡ 미니홈피</div>
    <div class="win d" style="margin-top:8px;padding:6px 8px;font-size:12px;background:#f5f9fc">♪ BGM 　RAW DANCE 수원 - 월요일 ▶ ■</div>
    <div style="margin-top:12px"><span class="tab blue">홈</span><span class="tab">다이어리</span><span class="tab">사진첩</span><span class="tab">방명록</span></div>
    <div class="win" style="padding:10px;border-radius:0 10px 10px 10px"><div class="k" style="font-size:18px">📖 1월 4일 월요일 다이어리</div>
      ${CL.map(c => `<div class="dash flex" style="height:58px;gap:10px"><span class="d orange" style="font-size:15px;width:48px">${c[0]}</span><div><div class="k" style="font-size:18px">${c[2]}</div><div class="d" style="font-size:11px;color:#888">${c[3]}쌤 · ${c[4]}홀</div></div></div>`).join('')}</div>
    <div class="d" style="font-size:11px;color:#888;margin-top:8px">오늘 기분 : 😎 춤추고 싶은 날</div></div>`,
    `<div class="abs" style="inset:0;background:#cfe3f2"></div>
  <div class="abs win" style="left:14px;right:14px;top:14px;bottom:14px;padding:10px;overflow:hidden">
    <div class="d" style="font-size:12px"><span class="orange">TODAY 152</span> | TOTAL 20500</div><div class="k blue" style="font-size:22px">키리쌤의 재즈 미니홈피 ♬</div>
    <div style="margin-top:8px;height:300px;border:1px solid #9fb6c8;background:url(${photo}) center/cover"></div>
    <div class="k" style="font-size:16px;margin-top:8px">👤 KIRY · JAZZ · 수 20:50 · A홀</div>
    <div class="k blue" style="font-size:14px;margin-top:10px">일촌평</div>
    ${['수요일 밤 재즈 같이 춰요 ♪', '처음이어도 괜찮아요 :)', '체험 신청은 인스타 DM!'].map(t => `<div class="dash d" style="font-size:12px;padding:6px 0">· ${t}</div>`).join('')}</div>`,
    `<div class="abs" style="inset:0;background:repeating-linear-gradient(0deg,#cfe3f2 0 6px,#d8e9f6 6px 12px)"></div>
  <div class="abs win" style="left:20px;right:20px;top:20px;bottom:72px;padding:20px 26px">
    <div class="flex" style="justify-content:space-between"><span class="k blue" style="font-size:40px">RAW 미니홈피 · 시즌 2 방문자 순위</span><span class="d orange" style="font-size:18px">TODAY 46 | TOTAL 2027</span></div>
    <div class="win d" style="margin-top:12px;padding:8px 12px;font-size:14px;background:#f5f9fc">♪ BGM 　로우댄스 시즌2 테마 ▶ ■ 　·　 시즌 마감 D-21</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px 30px;margin-top:20px">${RK.map((r, i) => `<div class="dash flex" style="height:112px;gap:14px"><span class="d" style="font-size:30px;width:44px;color:${i < 3 ? '#f27b1f' : '#888'}">${i + 1}</span>
      <span style="font-size:36px">${['👑', '🌟', '🍀', '🐰', '🐻', '🐣'][i]}</span><div style="flex:1"><div class="k" style="font-size:28px">${r[0]}</div><div class="d" style="font-size:13px;color:#888">방문 ${r[1]} · 연속 ${r[2]}일</div></div></div>`).join('')}</div></div>
  <div class="abs k flex" style="left:0;right:0;bottom:0;height:52px;justify-content:center;background:#2a7ab9;color:#fff;font-size:20px">🖱 내 이름을 눌러 방명록 남기기 (출석)</div>`, false);
}

// ───────── Q. CONVENIENCE STORE 편의점 진열대
{
  const tag = (t, p, col = '#ffd400') => `<div style="background:${col};color:#111;border-radius:4px;padding:4px 8px;display:inline-block"><div class="k" style="font-size:13px">${t}</div><div class="r" style="font-size:20px;line-height:1">${p}</div></div>`;
  C.q = shell('Q', `
body.Q{background:#f3f4f6;color:#16161a}.Q .k{font-family:"Black Han Sans"}.Q .r{font-family:"Rubik Mono One"}.Q .m{font-family:Montserrat;font-weight:800}
.Q .shelf{border-bottom:12px solid #c9ced6;box-shadow:0 6px 0 #aab1bb}.Q .stripe{background:linear-gradient(90deg,#00a651 0 33%,#ff7a00 33% 66%,#7b2cbf 66%)}`,
    ['SEASON 2 시안 Q', 'CONVENIENCE STORE 편의점 진열대', '형광등 흰색 · 진열대 · 노란 가격표 · NEW 신상 · 인기상품 순위'],
    '동네 편의점처럼 친근하고 재밌게(특정 브랜드 아님). 수업 = 오늘 진열된 상품, 선생님 = 신상 출시, 출석 순위 = 이번 주 인기상품 TOP. 가격표 대신 시간을 붙임.',
    `<div class="abs stripe" style="left:0;right:0;top:0;height:10px"></div>
  <div class="abs" style="left:20px;top:28px"><div class="m" style="font-size:13px;letter-spacing:.2em;color:#00a651">RAW MART · 24H DANCE</div><div class="k" style="font-size:50px;line-height:1.1">오늘 입고<br>월요일 상품</div><div class="m" style="font-size:14px;opacity:.6">01.04 · 5 ITEMS</div></div>
  <div class="abs" style="left:16px;right:16px;top:216px">${CL.map((c, i) => `<div class="shelf flex" style="height:68px;margin-bottom:16px;gap:12px;padding:0 6px"><span style="font-size:34px">${['🧃', '🍙', '🥤', '🍫', '🌶️'][i]}</span><div style="flex:1"><div class="k" style="font-size:20px">${c[2]}</div><div class="m" style="font-size:11px;opacity:.6">${c[3]} · ${c[4]}홀 코너</div></div>${tag(i === 3 ? '인기' : 'TIME', c[0], i === 3 ? '#ff7a00' : '#ffd400')}</div>`).join('')}</div>`,
    `<div class="ph"></div><div class="abs stripe" style="left:0;right:0;top:0;height:10px"></div>
  <div class="abs k flex" style="right:16px;top:28px;width:110px;height:110px;border-radius:50%;background:#ff2d55;color:#fff;justify-content:center;text-align:center;font-size:26px;line-height:1.05;transform:rotate(-10deg)">NEW<br>신상!</div>
  <div class="abs" style="left:16px;right:16px;bottom:26px;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,.35)"><div class="stripe" style="height:8px"></div>
    <div style="padding:12px 14px"><div class="m" style="font-size:12px;color:#00a651;letter-spacing:.15em">RAW MART 신상품 출시</div><div class="k" style="font-size:42px;line-height:1.05">키리 재즈 KIRY</div>
    <div class="flex" style="justify-content:space-between;margin-top:8px"><span class="m" style="font-size:14px;opacity:.7">A홀 코너 · 매주 수요일</span>${tag('입고 시간', '20:50')}</div></div></div>`,
    `<div class="abs stripe" style="left:0;right:0;top:0;height:12px"></div>
  <div class="abs" style="left:36px;top:34px"><div class="m" style="font-size:16px;letter-spacing:.25em;color:#00a651">RAW MART · SEASON 2</div><div class="k" style="font-size:56px">이번 주 인기상품 순위</div></div>
  <div class="abs m" style="right:36px;top:56px;font-size:20px;background:#16161a;color:#fff;padding:6px 14px;border-radius:6px">시즌 마감 D-21</div>
  <div class="abs" style="left:36px;right:36px;top:170px;display:grid;grid-template-columns:repeat(3,1fr);gap:0 24px">${RK.map((r, i) => `<div class="shelf" style="height:170px;margin-bottom:20px;position:relative;padding:14px 10px">
    <div class="flex" style="gap:10px"><span style="font-size:56px">${['🥇', '🥈', '🥉', '🍙', '🧃', '🍫'][i]}</span><div><div class="k" style="font-size:30px">${r[0]}</div><div class="m" style="font-size:14px;opacity:.6">${r[2] ? '연속 ' + r[2] + '일 품절 임박' : '재입고 대기'}</div></div></div>
    <div class="abs" style="left:10px;bottom:8px">${tag(i + 1 + '위', r[1] + 'P', i === 0 ? '#ff7a00' : '#ffd400')}</div></div>`).join('')}</div>
  <div class="abs k flex" style="left:0;right:0;bottom:0;height:52px;justify-content:center;background:#00a651;color:#fff;font-size:20px">🛒 내 이름을 눌러 계산하기 (출석 체크)</div>`, false);
}

// ───────── R. AWARDS 연말 시상식 · 레드카펫
{
  C.r = shell('R', `
body.R{background:#0a0807}.R .pf{font-family:"Playfair Display";font-weight:900}.R .gb{font-family:"Gowun Batang";font-weight:700}.R .m{font-family:Montserrat;font-weight:800}
.R .gold{color:#d9b25f}.R .gd{background:linear-gradient(135deg,#f3dc9a,#b8893a 50%,#f3dc9a)}.R .ln{border-top:1px solid #d9b25f55}
.R .spot{background:radial-gradient(ellipse at 50% 0,#ffffff22,transparent 60%)}`,
    ['SEASON 2 시안 R', 'AWARDS 시상식 · 레드카펫', '검정 · 금색 · 세리프 글씨 · 트로피 · 후보 발표 · 레드카펫'],
    '연말·연초 시상식처럼 고급스럽게. 수업 = 오늘의 시상 프로그램, 선생님 = 후보 소개(NOMINEE), 시즌 1~3위 = 대상·최우수상·우수상. 시즌 마지막 날 발표 이벤트와 연결 좋음.',
    `<div class="abs spot" style="inset:0"></div>
  <div class="abs" style="left:0;right:0;top:34px;text-align:center"><div class="m gold" style="font-size:12px;letter-spacing:.5em">THE RAW AWARDS</div><div class="pf" style="font-size:60px;font-style:italic;line-height:1.1">Monday</div><div class="gb gold" style="font-size:16px">2027. 01. 04 · 오늘의 프로그램</div></div>
  <div class="abs" style="left:34px;right:34px;top:200px">${CL.map((c, i) => `<div class="ln flex" style="height:72px;gap:14px"><span class="pf gold" style="font-size:22px;width:70px">${c[0]}</span><div style="flex:1"><div class="gb" style="font-size:21px">${c[2]}</div><div class="m" style="font-size:11px;letter-spacing:.15em;opacity:.6">${c[3]} · HALL ${c[4]}</div></div></div>`).join('')}<div class="ln"></div></div>
  <div class="abs" style="left:0;right:0;bottom:0;height:40px;background:#8b0f1e"></div>`,
    `<div class="ph" style="filter:saturate(.85) contrast(1.05)"></div><div class="abs" style="inset:0;background:linear-gradient(transparent 45%,#0a0807 90%)"></div>
  <div class="abs" style="inset:12px;border:2px solid #d9b25f"></div>
  <div class="abs" style="left:0;right:0;bottom:36px;text-align:center"><div class="m gold" style="font-size:13px;letter-spacing:.4em">NOMINEE · BEST JAZZ</div>
    <div class="pf" style="font-size:72px;font-style:italic;line-height:1">Kiry</div><div class="gb" style="font-size:18px;margin-top:4px">수요일 20:50 · A홀</div>
    <div class="gd" style="width:120px;height:2px;margin:12px auto 0"></div></div>`,
    `<div class="abs spot" style="inset:0"></div><div class="abs" style="left:0;right:0;bottom:52px;height:120px;background:linear-gradient(transparent,#8b0f1e55)"></div>
  <div class="abs" style="left:0;right:0;top:26px;text-align:center"><div class="m gold" style="font-size:16px;letter-spacing:.5em">SEASON 2 · THE RAW AWARDS</div><div class="pf" style="font-size:56px;font-style:italic">And the winner is…</div></div>
  <div class="abs m gold" style="right:36px;top:30px;font-size:16px;letter-spacing:.2em">시상까지 D-21</div>
  <div class="abs" style="left:60px;top:170px;width:400px;height:340px;border:2px solid #d9b25f;text-align:center;padding-top:20px">
    <div class="gb gold" style="font-size:28px">대상</div><div style="font-size:110px;line-height:1.25">🏆</div><div class="gb" style="font-size:52px">${RK[0][0]}</div><div class="pf gold" style="font-size:26px;font-style:italic">${RK[0][1]} points</div></div>
  <div class="abs" style="left:520px;right:60px;top:170px">${RK.slice(1).map((r, i) => `<div class="ln flex" style="height:68px;gap:16px"><span class="gb gold" style="font-size:22px;width:110px">${['최우수상', '우수상', '노미네이트', '노미네이트', '노미네이트'][i]}</span><span class="gb" style="font-size:30px;flex:1">${r[0]}</span><span class="pf gold" style="font-size:24px">${r[1]}</span></div>`).join('')}<div class="ln"></div></div>
  <div class="abs gb flex gd" style="left:0;right:0;bottom:0;height:52px;justify-content:center;color:#2a1d08;font-size:21px">✨ 내 이름을 눌러 레드카펫 입장 (출석 체크)</div>`);
}

(async () => {
  const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(C);
  const b = await launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const k of want) {
    await p.setContent(C[k], { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
    await p.screenshot({ path: path.join(__dirname, `concept-${k}.png`) }); console.log('concept-' + k);
  }
  await b.close();
})();
