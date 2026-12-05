// 시즌 2 디자인 시안 2차 10종 (S~AB): 댄스·스트릿·K-POP 문화 + 디자인 감각 위주. 순위 이름·점수는 지어낸 예시.
// node content/2026-12-06_season2-design-concepts/make2.js [s t ...] → concept-s..ab.png
const { launch } = require('../../tools/pw.js'); const fs = require('fs'), path = require('path');
const photo = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'kiry-frame.jpg')).toString('base64');
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '../../tools/daily-story/raw-logo.png')).toString('base64');
const CL = [['16:00', '17:00', '유아 K-POP', 'YUNI', 'A'], ['17:00', '18:00', '키즈 K-POP', 'YUNI', 'A'], ['18:00', '19:10', '취미 K-POP', 'YUNI', 'B'], ['19:40', '20:50', 'POPPING', 'SUNGMI', 'A'], ['20:50', '22:00', 'CHOREO', 'RAEKU', 'A']];
const RK = [['서하은', 312, 4], ['김도윤', 298, 4], ['박지안', 271, 3], ['이서아', 240, 3], ['최유나', 205, 2], ['정다온', 160, 0]];
const FAM = ['Anton', 'Black Han Sans', 'Do Hyeon', 'Bebas Neue', 'Noto Sans KR:wght@300;400;500;700;900', 'Montserrat:wght@600;800;900', 'Permanent Marker', 'Rubik Spray Paint',
  'Space Mono:wght@400;700', 'Monoton', 'Syne:wght@600;800', 'Archivo:wght@400;600;900', 'Archivo Black', 'Orbitron:wght@500;700;900', 'Press Start 2P', 'Gaegu:wght@400;700',
  'Nanum Pen Script', 'Hi Melody', 'Caveat:wght@600;700', 'Cormorant Garamond:ital,wght@0,500;1,500;1,600', 'Gowun Dodum', 'Unbounded:wght@300;500;800', 'Dongle:wght@400;700'];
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
const btn = (style, text) => `<div class="abs flex" style="left:0;right:0;bottom:0;height:52px;justify-content:center;font-size:20px;${style}">${text}</div>`;

// ───────── S. MIXTAPE 카세트 테이프 (90s 힙합)
{
  const stripe = 'linear-gradient(90deg,#ff5a1f 33%,#f2b134 33% 66%,#1f8a8a 66%)';
  const cas = (w, label) => { const h = Math.round(w * .63); return `<div style="width:${w}px;height:${h}px;background:#1b1b1b;border-radius:${w * .04}px;position:relative;box-shadow:0 14px 30px #0005">
    <div style="position:absolute;left:5%;right:5%;top:7%;height:62%;background:#efe6d2;border-radius:6px;overflow:hidden"><div style="height:14%;background:${stripe}"></div><div style="text-align:center;padding-top:1%">${label}</div></div>
    <div style="position:absolute;left:24%;right:24%;top:47%;height:18%;background:#2b2b2b;border-radius:40px;display:flex;align-items:center;justify-content:space-around">
      ${('<i style="width:' + w * .09 + 'px;height:' + w * .09 + 'px;border-radius:50%;border:' + w * .018 + 'px solid #efe6d2;background:#111;display:block"></i>').repeat(2)}</div>
    <div style="position:absolute;left:22%;right:22%;bottom:0;height:20%;background:#333;clip-path:polygon(8% 0,92% 0,100% 100%,0 100%)"></div></div>`; };
  C.s = shell('S', `body.S{background:#e9dfc8;color:#1b1b1b}.S .an{font-family:Anton}.S .k{font-family:"Black Han Sans"}.S .mk{font-family:"Permanent Marker"}.S .mono{font-family:"Space Mono";font-weight:700}`,
    ['SEASON 2 시안 S', 'MIXTAPE 카세트 테이프', '크림 · 주황 · 청록 · 카세트 라벨 · 손글씨 마커 · 90년대 힙합 감성'],
    '90년대 힙합 믹스테이프 느낌. 수업 = 오늘의 SIDE A 트랙, 선생님 = 카세트 라벨에 손글씨, 출석 순위 = 이번 시즌 TOP TRACKS. 스트릿 장르반과 잘 맞음.',
    `<div class="abs" style="inset:0;background:#efe6d2"></div>
  <div class="abs" style="left:0;right:0;top:0;height:200px;background:#ff5a1f;padding:22px"><div class="mono" style="font-size:13px;letter-spacing:.2em">RAW MIXTAPE · C-90</div>
    <div class="an" style="font-size:90px;line-height:.95">MONDAY</div><div class="mk" style="font-size:22px">side A · 01.04</div></div>
  <div class="abs" style="left:22px;right:22px;top:214px">${CL.map((c, i) => `<div class="flex" style="height:68px;border-bottom:2px dashed #1b1b1b33;gap:12px"><span class="mono" style="font-size:14px;width:28px;color:#ff5a1f">A${i + 1}</span>
    <div style="flex:1"><div class="k" style="font-size:22px">${c[2]}</div><div class="mk" style="font-size:15px;opacity:.75">${c[3]} · ${c[4]}홀</div></div><span class="an" style="font-size:30px">${c[0]}</span></div>`).join('')}</div>
  <div class="abs" style="left:22px;right:22px;bottom:20px;height:14px;background:${stripe}"></div>`,
    `<div class="ph" style="filter:sepia(.3) contrast(1.1)"></div><div class="abs" style="inset:0;background:linear-gradient(transparent 55%,#0008)"></div>
  <div class="abs mono" style="left:16px;top:16px;background:#1b1b1b;color:#efe6d2;padding:4px 10px;font-size:13px"><span style="color:#ff3b30">●</span> REC · SIDE B</div>
  <div class="abs" style="left:18px;right:18px;bottom:28px;transform:rotate(-3deg);background:#efe6d2;color:#1b1b1b;border-radius:6px;padding:12px 16px;box-shadow:0 8px 20px #0006">
    <div style="height:8px;background:${stripe}"></div><div class="mk" style="font-size:54px;line-height:1.15;margin-top:6px">KIRY</div>
    <div class="mono" style="font-size:15px">— JAZZ</div><div class="mono" style="font-size:15px;color:#ff5a1f">WED 20:50 · A HALL</div></div>`,
    `<div class="abs" style="inset:0;background:#efe6d2"></div>
  <div class="abs" style="left:40px;top:28px;color:#1b1b1b"><div class="mono" style="font-size:16px;color:#ff5a1f;letter-spacing:.15em">RAW MIXTAPE VOL.2 · SEASON 2</div><div class="an" style="font-size:66px;line-height:1">TOP TRACKS</div></div>
  <div class="abs mk" style="right:40px;top:44px;font-size:28px;color:#1f8a8a;transform:rotate(-3deg)">끝까지 D-21!</div>
  <div class="abs" style="left:40px;top:160px">${cas(450, `<div class="mono" style="font-size:13px;color:#ff5a1f">TRACK 01 · No.1</div><div class="k" style="font-size:40px;line-height:1.1;color:#1b1b1b">${RK[0][0]}</div>`)}
    <div class="mono flex" style="gap:10px;margin-top:22px;font-size:16px;color:#1b1b1b"><span style="background:#1b1b1b;color:#efe6d2;padding:4px 10px">▶ NOW PLAYING</span>${RK[0][1]} PLAYS · ${RK[0][2]}주 연속</div></div>
  <div class="abs" style="left:540px;right:40px;top:150px;color:#1b1b1b">${RK.map((r, i) => `<div class="flex" style="height:64px;border-bottom:2px dashed #1b1b1b33;gap:16px">
    <span class="mono" style="font-size:18px;width:34px;color:${i ? '#1b1b1b88' : '#ff5a1f'}">${String(i + 1).padStart(2, '0')}</span><span class="k" style="font-size:28px;flex:1">${r[0]}</span><span class="mono" style="font-size:18px">${r[1]} PLAYS</span></div>`).join('')}</div>
  ${btn('background:#1b1b1b;color:#efe6d2;font-family:\'Black Han Sans\'', '▶ 내 이름을 눌러 재생 (출석 체크)')}`, false);
}

// ───────── T. GRAFFITI 그래피티 벽
{
  const wall = 'radial-gradient(circle at 20% 30%,#4c4c50,transparent 45%),radial-gradient(circle at 80% 70%,#2c2c2f,transparent 50%),radial-gradient(#ffffff08 1px,transparent 1.5px) 0 0/6px 6px,#3a3a3d';
  const tag = (t, col, fs, rot) => `<span class="k" style="display:inline-block;font-size:${fs}px;color:${col};transform:rotate(${rot}deg);text-shadow:3px 3px 0 #111,0 0 22px ${col}66">${t}</span>`;
  C.t = shell('T', `body.T{background:#232325}.T .k{font-family:"Black Han Sans"}.T .sp{font-family:"Rubik Spray Paint","Permanent Marker"}.T .mk{font-family:"Permanent Marker"}
.T .paper{background:#f4f1ea;color:#111;position:relative;box-shadow:2px 4px 10px #0007}.T .tape{position:absolute;top:-9px;left:50%;width:70px;height:20px;margin-left:-35px;background:#ffe45c99;transform:rotate(-4deg)}`,
    ['SEASON 2 시안 T', 'GRAFFITI 그래피티 벽', '콘크리트 벽 · 스프레이 글씨 · 형광 핑크/라임 · 종이 스티커 · 공사장 테이프'],
    '스트릿 댄스 문화 그대로. 수업 = 벽에 붙인 종이 스티커, 선생님 = 스프레이로 쓴 이름 + "HELLO" 이름표 스티커, 출석 순위 = 벽에 남긴 태그(HALL OF FAME).',
    `<div class="abs" style="inset:0;background:${wall}"></div>
  <div class="abs sp" style="left:18px;top:14px;font-size:110px;line-height:1;color:#ff3ea5;transform:rotate(-6deg);text-shadow:4px 4px 0 #111">MON</div>
  <div class="abs mk" style="left:200px;top:96px;font-size:30px;color:#c6ff3d;transform:rotate(-4deg)">01.04</div>
  <div class="abs" style="left:22px;right:22px;top:190px">${CL.map((c, i) => `<div class="paper flex" style="height:68px;margin-bottom:12px;padding:0 14px;gap:12px;transform:rotate(${[-1.5, 1, -0.8, 1.6, -1.2][i]}deg)"><div class="tape"></div>
    <span class="mk" style="font-size:26px;width:80px">${c[0]}</span><div><div class="k" style="font-size:22px">${c[2]}</div><div class="mk" style="font-size:14px;opacity:.7">${c[3]} · ${c[4]}홀</div></div></div>`).join('')}</div>`,
    `<div class="ph" style="filter:grayscale(.6) contrast(1.2)"></div>
  <div class="abs sp" style="left:14px;top:30px;font-size:96px;color:#c6ff3d;transform:rotate(-8deg);text-shadow:4px 4px 0 #111,0 0 30px #c6ff3d88">KIRY</div>
  <div class="abs" style="left:28px;right:28px;bottom:34px;border-radius:12px;overflow:hidden;transform:rotate(3deg);box-shadow:3px 6px 14px #0008">
    <div style="background:#e4252b;color:#fff;text-align:center;padding:6px 0"><div class="mk" style="font-size:30px;line-height:1">HELLO</div><div style="font-size:13px;font-weight:700">my class is</div></div>
    <div style="background:#fff;color:#111;text-align:center;padding:10px 0 12px"><div class="mk" style="font-size:46px;line-height:1">JAZZ</div><div class="k" style="font-size:18px;margin-top:4px">수 20:50 · A홀</div></div></div>`,
    `<div class="abs" style="inset:0;background:${wall}"></div>
  <div class="abs sp" style="left:36px;top:18px;font-size:76px;color:#ffd400;transform:rotate(-3deg);text-shadow:4px 4px 0 #111">HALL OF FAME</div>
  <div class="abs mk" style="right:40px;top:40px;font-size:26px;color:#fff;transform:rotate(4deg)">SEASON 2 · D-21</div>
  <div class="abs" style="left:60px;top:150px">${tag('👑 ' + RK[0][0], '#ff3ea5', 120, -5)}<div class="mk" style="font-size:34px;color:#fff;margin:6px 0 0 30px">${RK[0][1]} · ${RK[0][2]}주 연속</div></div>
  <div class="abs" style="left:610px;top:160px">${tag(RK[1][0], '#c6ff3d', 76, 5)}</div>
  <div class="abs" style="left:640px;top:290px">${tag(RK[2][0], '#3ee6ff', 66, -3)}</div>
  <div class="abs" style="left:70px;top:420px">${tag(RK[3][0], '#ff8a1f', 54, 3)}</div>
  <div class="abs" style="left:370px;top:440px">${tag(RK[4][0], '#ffffff', 48, -4)}</div>
  <div class="abs" style="left:680px;top:430px">${tag(RK[5][0], '#ffd400', 44, 2)}</div>
  ${btn('background:repeating-linear-gradient(45deg,#ffd400 0 24px,#111 24px 48px)', '<span class="k" style="background:#111;color:#ffd400;padding:4px 18px">내 이름을 눌러 출석 태그 남기기</span>')}`);
}

// ───────── U. NEON CLUB 네온사인
{
  const glow = c => `color:#fff;text-shadow:0 0 4px #fff,0 0 10px ${c},0 0 24px ${c},0 0 48px ${c}`;
  const box = c => `border:2px solid #fff;box-shadow:0 0 6px ${c},0 0 18px ${c},inset 0 0 10px ${c}`;
  const brick = 'repeating-linear-gradient(0deg,#120a1d 0 36px,#0a0612 36px 39px),#0d0716';
  C.u = shell('U', `body.U{background:#08050e}.U .mo{font-family:Monoton}.U .k{font-family:"Do Hyeon"}.U .bb{font-family:"Bebas Neue"}`,
    ['SEASON 2 시안 U', 'NEON CLUB 네온사인', '어두운 벽돌 · 핑크/하늘 네온 · 반짝이는 글씨 · 클럽 VIP 리스트'],
    '밤 수업 분위기를 살린 네온사인. 수업 = 오늘 밤 OPEN, 선생님 = 네온 테두리 영상, 출석 순위 = 클럽 VIP 리스트. 저녁·성인반 감성.',
    `<div class="abs" style="inset:0;background:${brick}"></div>
  <div class="abs mo" style="left:0;right:0;top:30px;text-align:center;font-size:76px;${glow('#ff2bd6')}">OPEN</div>
  <div class="abs bb" style="left:0;right:0;top:128px;text-align:center;font-size:30px;letter-spacing:.3em;${glow('#29e6ff')}">MONDAY · 01.04</div>
  <div class="abs" style="left:24px;right:24px;top:196px">${CL.map((c, i) => `<div class="flex" style="height:64px;margin-bottom:12px;border-radius:12px;padding:0 16px;gap:14px;${box(i % 2 ? '#29e6ff' : '#ff2bd6')}">
    <span class="bb" style="font-size:32px;width:72px;${glow('#ff2bd6')}">${c[0]}</span><div><div class="k" style="font-size:24px;${glow('#29e6ff')}">${c[2]}</div><div class="bb" style="font-size:15px;letter-spacing:.1em;opacity:.8">${c[3]} · ${c[4]} HALL</div></div></div>`).join('')}</div>`,
    `<div class="ph" style="filter:brightness(.7) contrast(1.15)"></div><div class="abs" style="inset:0;background:linear-gradient(160deg,#ff2bd655,#29e6ff33);mix-blend-mode:color"></div>
  <div class="abs" style="inset:14px;border-radius:14px;${box('#ff2bd6')}"></div>
  <div class="abs bb" style="left:0;right:0;top:34px;text-align:center;font-size:24px;letter-spacing:.4em;${glow('#29e6ff')}">JAZZ NIGHT</div>
  <div class="abs" style="left:0;right:0;bottom:40px;text-align:center"><div class="mo" style="font-size:66px;${glow('#ff2bd6')}">KIRY</div><div class="bb" style="font-size:26px;letter-spacing:.2em;${glow('#29e6ff')}">WED 20:50 · A HALL</div></div>`,
    `<div class="abs" style="inset:0;background:${brick}"></div>
  <div class="abs mo" style="left:40px;top:26px;font-size:58px;${glow('#ff2bd6')}">RAW CLUB</div>
  <div class="abs bb" style="left:44px;top:106px;font-size:26px;letter-spacing:.3em;${glow('#29e6ff')}">SEASON 2 · VIP LIST</div>
  <div class="abs bb" style="right:40px;top:44px;font-size:28px;letter-spacing:.1em;${glow('#ffd23f')}">LAST CALL D-21</div>
  <div class="abs" style="left:40px;top:170px;width:400px;height:370px;border-radius:24px;text-align:center;padding-top:26px;${box('#ffd23f')}">
    <div style="font-size:84px;line-height:1;${glow('#ffd23f')}">♛</div><div class="bb" style="font-size:24px;letter-spacing:.3em;margin-top:6px;${glow('#ffd23f')}">VIP No.1</div>
    <div class="k" style="font-size:70px;line-height:1.2;${glow('#ff2bd6')}">${RK[0][0]}</div><div class="bb" style="font-size:34px;${glow('#29e6ff')}">${RK[0][1]} PTS</div></div>
  <div class="abs" style="left:490px;right:40px;top:176px">${RK.slice(1).map((r, i) => `<div class="flex" style="height:72px;border-bottom:1px solid #ffffff22;gap:18px">
    <span class="bb" style="font-size:34px;width:40px;${glow('#29e6ff')}">${i + 2}</span><span class="k" style="font-size:34px;flex:1;${glow(i < 2 ? '#ff2bd6' : '#7a4dff')}">${r[0]}</span><span class="bb" style="font-size:30px;opacity:.9">${r[1]}</span></div>`).join('')}</div>
  ${btn('background:#ff2bd6;box-shadow:0 0 30px #ff2bd6;font-family:\'Do Hyeon\';font-size:24px', '✦ 내 이름을 눌러 입장 (출석 체크)')}`);
}

// ───────── V. VINYL DJ 턴테이블
{
  const vinyl = (d, label) => `<div style="width:${d}px;height:${d}px;border-radius:50%;background:radial-gradient(circle,transparent 31%,#0000 31%),repeating-radial-gradient(circle,#141414 0 2px,#1f1f1f 2px 4px);position:relative;box-shadow:0 10px 30px #000a">
    <div style="position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 30deg,#ffffff00,#ffffff14 10%,#ffffff00 20%,#ffffff00 50%,#ffffff14 60%,#ffffff00 70%)"></div>
    <div style="position:absolute;left:31%;top:31%;width:38%;height:38%;border-radius:50%;background:#ff6a2b;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#111;text-align:center">${label}</div>
    <div style="position:absolute;left:49%;top:49%;width:2%;height:2%;border-radius:50%;background:#111"></div></div>`;
  C.v = shell('V', `body.V{background:#111}.V .sy{font-family:Syne;font-weight:800}.V .k{font-family:"Black Han Sans"}.V .mono{font-family:"Space Mono";font-weight:700}.V .cr{color:#f3ead8}.V .or{color:#ff6a2b}`,
    ['SEASON 2 시안 V', 'VINYL DJ 턴테이블', '검정 · 크림 · 주황 · LP판 · 레코드 상자 · NOW PLAYING'],
    'DJ 부스·LP판 감성. 수업 = 레코드 상자에서 고르는 오늘의 판, 선생님 = 지금 재생 중(NOW PLAYING), 출석 1위 = 턴테이블에 올라간 LP 라벨.',
    `<div class="abs" style="right:-150px;top:-150px">${vinyl(380, '')}</div>
  <div class="abs" style="left:22px;top:26px"><div class="mono or" style="font-size:13px;letter-spacing:.2em">RAW RECORDS</div><div class="mono cr" style="font-size:16px;margin-top:6px">TONIGHT'S</div><div class="sy cr" style="font-size:50px;line-height:1">SET<br>LIST</div><div class="mono" style="font-size:14px;opacity:.6;margin-top:6px">MON · 01.04</div></div>
  <div class="abs" style="left:22px;right:22px;top:220px">${CL.map((c, i) => `<div class="flex" style="height:72px;margin-bottom:6px;gap:14px">
    <div style="width:66px;height:66px;flex:none;background:${['#f3ead8', '#ff6a2b', '#3d6bff', '#e8c547', '#ff3b5c'][i]};position:relative;overflow:hidden"><div style="position:absolute;right:-20px;top:7px;width:52px;height:52px;border-radius:50%;background:#111;border:8px solid #222"></div></div>
    <div style="flex:1"><div class="k cr" style="font-size:22px">${c[2]}</div><div class="mono" style="font-size:13px;opacity:.6">${c[0]} · ${c[3]} · ${c[4]}</div></div></div>`).join('')}</div>`,
    `<div class="ph" style="filter:contrast(1.1) saturate(.8)"></div><div class="abs" style="inset:0;background:linear-gradient(transparent 50%,#111 92%)"></div>
  <div class="abs" style="left:18px;right:18px;bottom:24px"><div class="flex" style="gap:14px">${vinyl(86, '')}
    <div><div class="mono or" style="font-size:13px;letter-spacing:.2em">♪ NOW PLAYING</div><div class="sy cr" style="font-size:52px;line-height:1">KIRY</div><div class="mono" style="font-size:14px;opacity:.75">JAZZ · WED 20:50 · A</div></div></div>
    <div class="flex mono" style="gap:10px;margin-top:14px;font-size:12px;opacity:.8"><span>0:09</span><div style="flex:1;height:3px;background:#444"><div style="width:60%;height:100%;background:#ff6a2b"></div></div><span>0:15</span></div></div>`,
    `<div class="abs" style="left:36px;top:30px"><div class="mono or" style="font-size:16px;letter-spacing:.2em">RAW RECORDS · SEASON 2</div><div class="sy cr" style="font-size:60px;line-height:1.05">THE CHART</div></div>
  <div class="abs mono cr" style="right:36px;top:48px;font-size:20px;border:2px solid #f3ead8;padding:4px 12px">SIDE END D-21</div>
  <div class="abs" style="left:36px;top:150px;width:500px;height:400px;background:linear-gradient(#2a2a2a,#1c1c1c);border-radius:16px;box-shadow:inset 0 0 0 2px #333">
    <div class="abs" style="left:24px;top:22px">${vinyl(356, `<div class="mono" style="font-size:11px">No.1 · ${RK[0][1]}</div><div class="k" style="font-size:30px;line-height:1.1">${RK[0][0]}</div>`)}</div>
    <div class="abs" style="right:34px;top:30px;width:34px;height:34px;border-radius:50%;background:#bbb"></div><div class="abs" style="right:48px;top:48px;width:8px;height:250px;background:#ccc;border-radius:4px;transform-origin:top;transform:rotate(18deg)"></div>
    <div class="abs mono" style="right:20px;bottom:18px;font-size:12px;color:#ff6a2b">33⅓ ●</div></div>
  <div class="abs" style="left:580px;right:36px;top:160px">${RK.slice(1).map((r, i) => `<div class="flex" style="height:76px;border-bottom:1px solid #333;gap:16px"><span class="mono or" style="font-size:20px;width:36px">${String(i + 2).padStart(2, '0')}</span>
    <span class="k cr" style="font-size:30px;flex:1">${r[0]}</span><span class="mono" style="font-size:18px;opacity:.7">${r[1]}</span></div>`).join('')}</div>
  ${btn('background:#ff6a2b;color:#111;font-family:\'Black Han Sans\'', '♪ 내 이름을 눌러 오늘의 판 올리기 (출석)')}`);
}

// ───────── W. COMEBACK 앨범 티저 (K-POP)
{
  const holo = 'linear-gradient(135deg,#e9e4ff,#ffe3f1 30%,#dff6ff 60%,#fff6d9 85%,#e9e4ff)';
  C.w = shell('W', `body.W{background:#f4f1ec;color:#1a1a1a}.W .un{font-family:Unbounded}.W .cg{font-family:"Cormorant Garamond";font-style:italic}.W .gd{font-family:"Gowun Dodum"}.W .ln{border-top:1px solid #1a1a1a22}`,
    ['SEASON 2 시안 W', 'COMEBACK 앨범 티저', '오프화이트 · 파스텔 홀로그램 · 얇은 글씨 · 컨셉 포토 · 트랙리스트 · 컴백 D-day'],
    'K-POP 앨범 컴백 티저처럼 깔끔하고 세련되게. 수업 = 트랙리스트, 선생님 = 컨셉 포토, 출석 순위 = 시즌 2 앨범 트랙(1위 = 타이틀곡). K-POP반·청소년이 바로 알아보는 감성.',
    `<div class="abs" style="inset:0;background:#f4f1ec"></div><div class="abs" style="left:-60px;top:-60px;width:260px;height:260px;border-radius:50%;background:${holo};filter:blur(10px)"></div>
  <div class="abs" style="left:26px;top:40px"><div class="un" style="font-size:12px;font-weight:500;letter-spacing:.3em">RAW · 2ND SEASON</div><div class="un" style="font-size:44px;font-weight:300;line-height:1.1;margin-top:8px">SCHEDULE</div><div class="cg" style="font-size:24px">Monday, Jan 4</div></div>
  <div class="abs" style="left:26px;right:26px;top:210px">${CL.map((c, i) => `<div class="ln flex" style="height:70px;gap:14px"><span class="un" style="font-size:11px;width:56px;font-weight:500">TRACK<br>0${i + 1}</span>
    <div style="flex:1"><div class="gd" style="font-size:20px">${c[2]}</div><div class="un" style="font-size:10px;letter-spacing:.15em;opacity:.55">${c[3]} — HALL ${c[4]}</div></div><span class="un" style="font-size:17px;font-weight:300">${c[0]}</span></div>`).join('')}<div class="ln"></div></div>
  <div class="abs un" style="left:26px;bottom:22px;font-size:11px;letter-spacing:.2em;opacity:.5">#RAW_SEASON2</div>`,
    `<div class="abs" style="inset:0;background:#f4f1ec"></div>
  <div class="abs" style="left:24px;right:24px;top:56px;height:440px;background:url(${photo}) center/cover;filter:saturate(.7) brightness(1.05) contrast(.95)"></div><div class="abs" style="left:24px;right:24px;top:56px;height:440px;background:${holo};mix-blend-mode:soft-light;opacity:.8"></div>
  <div class="abs un" style="left:24px;top:24px;font-size:11px;letter-spacing:.3em">CONCEPT PHOTO #1</div><div class="abs un" style="right:24px;top:24px;font-size:11px;letter-spacing:.2em">RAW</div>
  <div class="abs" style="left:24px;right:24px;top:514px"><div class="un" style="font-size:40px;font-weight:800;letter-spacing:.04em">KIRY</div><div class="cg" style="font-size:24px;margin-top:-2px">the Jazz</div>
    <div class="un" style="font-size:11px;letter-spacing:.2em;margin-top:8px;opacity:.6">EVERY WED 20:50 · HALL A</div></div>`,
    `<div class="abs" style="inset:0;background:#f4f1ec"></div>
  <div class="abs" style="left:44px;top:44px;width:400px;height:400px;background:${holo};box-shadow:0 20px 50px #0002;overflow:hidden">
    <div class="abs" style="inset:0;background:radial-gradient(circle at 30% 30%,#ffffffaa,transparent 50%)"></div>
    <img src="${logo}" class="abs" style="left:110px;top:130px;width:180px;filter:drop-shadow(0 4px 14px #7a6bff66)">
    <div class="abs un" style="left:24px;bottom:22px;font-size:13px;letter-spacing:.3em;font-weight:500">SEASON 2</div><div class="abs cg" style="right:24px;bottom:18px;font-size:22px">Vol. 2</div></div>
  <div class="abs un" style="left:44px;top:470px;font-size:12px;letter-spacing:.25em;opacity:.6">THE 2ND SEASON ALBUM</div><div class="abs un" style="left:44px;top:494px;font-size:28px;font-weight:300">COMEBACK <b style="font-weight:800">D-21</b></div>
  <div class="abs" style="left:500px;right:44px;top:44px"><div class="un" style="font-size:13px;letter-spacing:.3em;font-weight:500">TRACKLIST</div><div class="cg" style="font-size:22px;opacity:.7;margin-bottom:12px">ranked by attendance</div>
    ${RK.map((r, i) => `<div class="ln flex" style="height:68px;gap:18px"><span class="un" style="font-size:16px;width:30px;font-weight:300">0${i + 1}</span><span class="gd" style="font-size:28px;flex:1">${r[0]}</span>
      ${i === 0 ? '<span class="un" style="font-size:11px;border:1px solid #1a1a1a;padding:3px 8px;letter-spacing:.2em">TITLE</span>' : ''}<span class="un" style="font-size:16px;font-weight:300;width:50px;text-align:right">${r[1]}</span></div>`).join('')}<div class="ln"></div></div>
  ${btn('background:#1a1a1a;color:#f4f1ec;font-family:\'Gowun Dodum\';font-size:21px;letter-spacing:.05em', '내 이름을 눌러 오늘 트랙 재생 · 출석')}`, false);
}

// ───────── X. SWISS 미니멀 타이포
{
  const OR = '#ff4f00';
  C.x = shell('X', `body.X{background:#e9e6df;color:#111}.X .ar{font-family:Archivo;font-weight:900;letter-spacing:-.04em}.X .ai{font-family:Archivo;font-weight:600}.X .k{font-family:"Noto Sans KR";font-weight:900;letter-spacing:-.03em}.X .rule{border-top:2px solid #111}`,
    ['SEASON 2 시안 X', 'SWISS 미니멀 타이포', '미색 · 검정 · 주황 한 가지 · 아주 큰 글씨 · 반듯한 격자 · 군더더기 없음'],
    '디자인 포스터처럼 글씨 크기와 여백만으로 멋을 냄. 꾸밈 없이 고급스럽고, 매일 바꿔 쓰기도 제일 쉬움. 수업·선생님·순위 모두 같은 규칙.',
    `<div class="abs" style="inset:0;background:#f2f0eb"></div>
  <div class="abs ar" style="left:16px;top:14px;font-size:132px;line-height:.9">MON</div><div class="abs ar" style="left:20px;top:150px;font-size:44px;color:${OR}">01.04</div>
  <div class="abs ai" style="right:18px;top:162px;font-size:12px;text-align:right;line-height:1.4">RAW DANCE<br>SUWON</div>
  <div class="abs" style="left:20px;right:20px;top:236px">${CL.map((c, i) => `<div class="rule" style="height:76px;display:grid;grid-template-columns:110px 1fr;align-items:center"><span class="ar" style="font-size:36px;${i === 4 ? 'color:' + OR : ''}">${c[0]}</span>
    <div><div class="k" style="font-size:22px">${c[2]}</div><div class="ai" style="font-size:12px;opacity:.6">${c[3]} / Hall ${c[4]}</div></div></div>`).join('')}<div class="rule"></div></div>`,
    `<div class="ph" style="filter:grayscale(1) contrast(1.25)"></div>
  <div class="abs" style="left:0;bottom:0;width:62%;height:240px;background:${OR}"></div>
  <div class="abs ar" style="right:-4px;top:0;font-size:150px;line-height:.8;color:#fff;writing-mode:vertical-rl">KIRY</div>
  <div class="abs" style="left:18px;bottom:20px;color:#111"><div class="ar" style="font-size:58px;line-height:.9">JAZZ</div><div class="ai" style="font-size:16px;margin-top:10px;line-height:1.4">Wed 20:50<br>Hall A</div></div>`,
    `<div class="abs" style="inset:0;background:#f2f0eb"></div>
  <div class="abs ai" style="left:40px;top:34px;font-size:16px">Season 2 — Attendance</div><div class="abs ai" style="left:330px;top:34px;font-size:16px;opacity:.6">RAW Dance Suwon</div>
  <div class="abs ar" style="right:40px;top:14px;font-size:80px;line-height:1">D-21</div>
  <div class="abs ar" style="left:24px;top:70px;font-size:440px;line-height:1;color:${OR}">1</div>
  <div class="abs" style="left:330px;top:300px"><div class="k" style="font-size:64px;line-height:1">${RK[0][0]}</div><div class="ar" style="font-size:40px;margin-top:6px">${RK[0][1]}</div></div>
  <div class="abs" style="left:600px;right:40px;top:150px">${RK.slice(1).map((r, i) => `<div class="rule" style="height:78px;display:grid;grid-template-columns:70px 1fr 70px;align-items:center"><span class="ar" style="font-size:40px">${i + 2}</span><span class="k" style="font-size:28px">${r[0]}</span><span class="ar" style="font-size:24px;text-align:right">${r[1]}</span></div>`).join('')}<div class="rule"></div></div>
  ${btn('background:#111;color:#f2f0eb;font-family:Archivo;font-weight:600', '<span class="k" style="font-size:20px">이름을 눌러 출석</span><span style="color:' + OR + ';margin-left:14px">→</span>')}`, false);
}

// ───────── Y. RISO 리소 프린트 진
{
  const P = '#ff48b0', B = '#0078bf', Yl = '#ffe800';
  const paper = 'radial-gradient(#0000000d 1px,transparent 1.2px) 0 0/5px 5px,#f3eee2';
  const mul = 'mix-blend-mode:multiply';
  C.y = shell('Y', `body.Y{background:#e8e2d3;color:#1b1b1b}.Y .ab{font-family:"Archivo Black"}.Y .k{font-family:"Black Han Sans"}.Y .mono{font-family:"Space Mono";font-weight:700}`,
    ['SEASON 2 시안 Y', 'RISO 리소 프린트 진', '종이 질감 · 형광 핑크 + 파랑 겹침 · 살짝 어긋난 인쇄 · 동그라미 · 독립잡지 감성'],
    '요즘 디자이너들이 좋아하는 리소 인쇄 포스터 느낌. 두 가지 색이 겹쳐 보라색이 되는 맛. 수업 = 잡지 목차, 선생님 = 파란 사진 + 핑크 글씨, 출석 순위 = 점수만큼 커지는 동그라미.',
    `<div class="abs" style="inset:0;background:${paper}"></div>
  <div class="abs" style="left:-40px;top:-30px;width:250px;height:250px;border-radius:50%;background:${P};${mul}"></div><div class="abs" style="left:110px;top:30px;width:200px;height:200px;border-radius:50%;background:${B};${mul};opacity:.85"></div>
  <div class="abs ab" style="left:22px;top:60px;font-size:96px;line-height:1;color:${B};${mul}">MON</div><div class="abs ab" style="left:27px;top:65px;font-size:96px;line-height:1;color:${P};${mul}">MON</div>
  <div class="abs mono" style="left:24px;top:170px;font-size:15px">RAW ZINE · ISSUE 01.04</div>
  <div class="abs" style="left:22px;right:22px;top:236px">${CL.map((c, i) => `<div class="flex" style="height:68px;border-top:2px solid ${B};gap:12px"><span class="ab" style="font-size:28px;color:${i % 2 ? B : P};width:92px">${c[0]}</span>
    <div><div class="k" style="font-size:22px;background:linear-gradient(transparent 55%,${i % 2 ? P : Yl} 55%);display:inline">${c[2]}</div><div class="mono" style="font-size:12px;opacity:.6">${c[3]} / ${c[4]}</div></div></div>`).join('')}</div>`,
    `<div class="abs" style="inset:0;background:${paper}"></div>
  <div class="abs" style="inset:18px 18px 150px;background:url(${photo}) center/cover;filter:grayscale(1) contrast(1.3)"></div><div class="abs" style="inset:18px 18px 150px;background:${B};mix-blend-mode:screen"></div>
  <div class="abs" style="right:-30px;top:120px;width:170px;height:170px;border-radius:50%;background:${P};${mul}"></div>
  <div class="abs ab" style="left:18px;bottom:52px;font-size:84px;line-height:1;color:${B};${mul}">KIRY</div><div class="abs ab" style="left:23px;bottom:57px;font-size:84px;line-height:1;color:${P};${mul}">KIRY</div>
  <div class="abs mono" style="left:22px;bottom:24px;font-size:15px">JAZZ — WED 20:50 — HALL A</div>`,
    `<div class="abs" style="inset:0;background:${paper}"></div>
  <div class="abs ab" style="left:36px;top:24px;font-size:58px;color:${B};${mul}">ATTENDANCE</div><div class="abs ab" style="left:40px;top:28px;font-size:58px;color:${P};${mul}">ATTENDANCE</div>
  <div class="abs mono" style="left:40px;top:100px;font-size:16px">RAW ZINE · SEASON 2 · 마감 D-21</div>
  ${RK.map((r, i) => { const d = Math.round(r[1] * 0.85), pos = [[40, 130], [330, 130], [610, 120], [110, 372], [390, 392], [650, 380]][i], col = [P, B, Yl, B, P, Yl][i];
      return `<div class="abs flex" style="left:${pos[0]}px;top:${pos[1]}px;width:${d}px;height:${d}px;border-radius:50%;background:${col};${mul};flex-direction:column;justify-content:center;text-align:center">
      <span class="ab" style="font-size:${i ? 22 : 30}px">${i + 1}</span><span class="k" style="font-size:${i ? 30 : 46}px;line-height:1.1">${r[0]}</span><span class="mono" style="font-size:${i ? 15 : 20}px">${r[1]}</span></div>`; }).join('')}
  ${btn(`background:${B};color:#fff;font-family:'Black Han Sans'`, '이름을 눌러 출석 → 내 동그라미 키우기')}`, false);
}

// ───────── Z. RHYTHM 리듬게임
{
  const cy = '#29f0ff', mg = '#ff2bd6', ye = '#ffe14d';
  const gl = c => `text-shadow:0 0 10px ${c},0 0 24px ${c}`;
  C.z = shell('Z', `body.Z{background:#070a1c}.Z .or{font-family:Orbitron;font-weight:900}.Z .ps{font-family:"Press Start 2P"}.Z .k{font-family:"Do Hyeon"}`,
    ['SEASON 2 시안 Z', 'RHYTHM 리듬게임', '남색 · 형광 하늘/핑크 · 떨어지는 노트 · PERFECT · COMBO · 하이스코어'],
    '1시즌 아케이드(B)를 "춤 = 리듬게임"으로 업그레이드. 수업 = 곡 선택 화면, 선생님 = 플레이 화면(PERFECT·COMBO), 출석 = 하이스코어 + 등급(S/A/B).',
    `<div class="abs" style="inset:0;background:linear-gradient(#0d1440,#070a1c)"></div>
  <div class="abs" style="left:22px;top:28px"><div class="ps" style="font-size:12px;color:${cy}">SONG SELECT</div><div class="or" style="font-size:46px;margin-top:10px;${gl(mg)}">MONDAY</div><div class="ps" style="font-size:10px;opacity:.6;margin-top:6px">STAGE 01.04</div></div>
  <div class="abs" style="left:18px;right:18px;top:176px">${CL.map((c, i) => `<div class="flex" style="height:72px;margin-bottom:10px;padding:0 14px;gap:12px;border-radius:8px;${i === 3 ? `border:2px solid ${cy};box-shadow:0 0 16px ${cy};background:#29f0ff18` : 'background:#ffffff0c;border:2px solid #ffffff14'}">
    <div style="flex:1"><div class="k" style="font-size:24px">${c[2]}</div><div class="ps" style="font-size:9px;opacity:.6;margin-top:4px">${c[3]} · HALL ${c[4]}</div></div><span class="or" style="font-size:22px;color:${i === 3 ? cy : '#fff'}">${c[0]}</span></div>`).join('')}</div>
  <div class="abs ps" style="left:0;right:0;bottom:24px;text-align:center;font-size:11px;color:${ye}">▲▼ SELECT · ● START</div>`,
    `<div class="ph" style="filter:brightness(.8)"></div>
  <div class="abs flex" style="left:14px;right:14px;top:14px;justify-content:space-between"><span class="or" style="font-size:20px">0098500</span><div style="width:120px;height:10px;border:2px solid #fff;padding:1px"><div style="width:80%;height:100%;background:${cy}"></div></div></div>
  <div class="abs" style="right:14px;top:60px;bottom:150px;width:120px;display:flex;gap:3px">${[0, 1, 2, 3].map(l => `<div style="flex:1;background:#ffffff14;position:relative">${[[0, 40], [1, 120], [2, 200], [3, 70], [0, 260], [2, 330], [1, 380]].filter(n => n[0] === l).map(n => `<div style="position:absolute;left:2px;right:2px;top:${n[1]}px;height:12px;border-radius:3px;background:${[mg, cy, cy, mg][l]};box-shadow:0 0 8px ${[mg, cy, cy, mg][l]}"></div>`).join('')}</div>`).join('')}</div>
  <div class="abs" style="right:14px;bottom:146px;width:120px;height:4px;background:#fff;box-shadow:0 0 10px #fff"></div>
  <div class="abs or" style="left:20px;top:220px;font-size:34px;color:${ye};${gl(ye)}">PERFECT</div><div class="abs or" style="left:22px;top:262px;font-size:22px;${gl(cy)}">128 COMBO</div>
  <div class="abs" style="left:0;right:0;bottom:0;height:130px;background:linear-gradient(transparent,#070a1cee 40%)"></div>
  <div class="abs" style="left:18px;bottom:22px"><div class="ps" style="font-size:10px;color:${cy}">NOW DANCING</div><div class="or" style="font-size:44px;${gl(mg)}">KIRY</div><div class="ps" style="font-size:10px;margin-top:4px">JAZZ · WED 20:50 · A</div></div>`,
    `<div class="abs" style="inset:0;background:linear-gradient(#0d1440,#070a1c)"></div>
  <div class="abs" style="left:36px;top:28px"><div class="ps" style="font-size:14px;color:${cy}">SEASON 2</div><div class="or" style="font-size:58px;margin-top:8px;${gl(mg)}">HIGH SCORE</div></div>
  <div class="abs ps" style="right:36px;top:52px;font-size:16px;color:${ye}">TIME LEFT D-21</div>
  <div class="abs ps flex" style="left:36px;right:36px;top:150px;font-size:11px;opacity:.6;gap:0"><span style="width:90px">RANK</span><span style="width:110px">GRADE</span><span style="flex:1">PLAYER</span><span style="width:260px">ACCURACY</span><span style="width:170px;text-align:right">SCORE</span></div>
  <div class="abs" style="left:36px;right:36px;top:170px">${RK.map((r, i) => { const g = ['S', 'S', 'A', 'A', 'B', 'C'][i], gc = { S: ye, A: cy, B: mg, C: '#8a8fb8' }[g], acc = Math.round(r[1] / 3.2);
      return `<div class="flex" style="height:56px;margin-bottom:5px;border-radius:8px;background:${i ? '#ffffff0a' : '#ffe14d14'};${i ? '' : 'border:2px solid ' + ye}">
    <span class="or" style="width:90px;padding-left:14px;font-size:26px">${i + 1}</span><span class="or" style="width:110px;font-size:36px;color:${gc};${gl(gc)}">${g}</span><span class="k" style="flex:1;font-size:30px">${r[0]}</span>
    <div style="width:260px;display:flex;align-items:center;gap:10px"><div style="width:180px;height:8px;background:#ffffff22"><div style="width:${acc}%;height:100%;background:${gc}"></div></div><span class="ps" style="font-size:10px">${acc}%</span></div>
    <span class="or" style="width:170px;text-align:right;padding-right:14px;font-size:24px">${String(r[1] * 1000).padStart(7, '0')}</span></div>`; }).join('')}</div>
  ${btn(`background:${mg};box-shadow:0 0 30px ${mg};font-family:'Do Hyeon';font-size:24px`, '● 내 이름을 눌러 PLAY (출석 체크)')}`);
}

// ───────── AA. BATTLE 댄스 배틀 대진표
{
  const Y = '#ffe500';
  const xerox = 'radial-gradient(#0000001a 1px,transparent 1.3px) 0 0/4px 4px,#ededed';
  const slot = (x, y, w, name, pts, win) => `<div class="abs flex" style="left:${x}px;top:${y}px;width:${w}px;height:54px;background:${win ? Y : '#fff'};border:3px solid #111;padding:0 14px;gap:10px;color:#111">
    <span class="k" style="font-size:26px;flex:1">${name}</span><span class="an" style="font-size:24px">${pts}</span></div>`;
  const ln = (x, y, w, h) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#111"></div>`;
  C.aa = shell('AA', `body.AA{background:#d9d9d9;color:#111}.AA .an{font-family:Anton}.AA .bb{font-family:"Bebas Neue"}.AA .k{font-family:"Black Han Sans"}.AA .mk{font-family:"Permanent Marker"}`,
    ['SEASON 2 시안 AA', 'BATTLE 댄스 배틀 대진표', '흑백 복사지 · 노랑 한 가지 · 배틀 플라이어 · 토너먼트 대진표 · WORKSHOP'],
    '실제 댄스 배틀 포스터(플라이어) 문법 그대로. 수업 = 오늘의 사이퍼 라운드, 선생님 = 워크숍 강사 소개, 출석 순위 = 4강 → 결승 대진표(점수 높은 쪽이 올라감). 스트릿 장르반 찐 감성.',
    `<div class="abs" style="inset:0;background:${xerox}"></div>
  <div class="abs" style="left:0;right:0;top:0;height:220px;background:#111;color:#fff;padding:22px">
    <div class="bb" style="font-size:20px;letter-spacing:.3em;color:${Y}">RAW SUWON PRESENTS</div><div class="an" style="font-size:82px;line-height:.95">CYPHER</div><div class="bb" style="font-size:30px;letter-spacing:.1em">MONDAY 01.04</div></div>
  <div class="abs" style="left:20px;right:20px;top:236px">${CL.map((c, i) => `<div class="flex" style="height:70px;border-bottom:3px solid #111;gap:12px"><span class="bb" style="font-size:18px;width:64px;background:${i === 4 ? Y : '#111'};color:${i === 4 ? '#111' : '#fff'};text-align:center">RND ${i + 1}</span>
    <div style="flex:1"><div class="k" style="font-size:22px">${c[2]}</div><div class="bb" style="font-size:16px;letter-spacing:.1em">${c[3]} · ${c[4]} HALL</div></div><span class="an" style="font-size:28px">${c[0]}</span></div>`).join('')}</div>`,
    `<div class="ph" style="filter:grayscale(1) contrast(1.6) brightness(1.05)"></div><div class="abs" style="inset:0;background:radial-gradient(#0000002a 1px,transparent 1.4px) 0 0/4px 4px"></div>
  <div class="abs an" style="left:-20px;right:-20px;top:40px;background:${Y};color:#111;text-align:center;font-size:40px;transform:rotate(-6deg);padding:2px 0">WORKSHOP</div>
  <div class="abs" style="left:0;right:0;bottom:0;background:#111;padding:14px 18px"><div class="bb" style="font-size:18px;letter-spacing:.3em;color:${Y}">JAZZ · INSTRUCTOR</div><div class="an" style="font-size:72px;line-height:1;color:#fff">KIRY</div>
    <div class="bb" style="font-size:24px;color:#fff;letter-spacing:.1em">EVERY WED 20:50 · A HALL</div></div>`,
    `<div class="abs" style="inset:0;background:${xerox}"></div>
  <div class="abs" style="left:36px;top:22px"><div class="bb" style="font-size:22px;letter-spacing:.3em">SEASON 2 · ATTENDANCE BATTLE</div><div class="an" style="font-size:62px;line-height:1">TOP 4 BRACKET</div></div>
  <div class="abs an" style="right:36px;top:36px;font-size:30px;background:#111;color:${Y};padding:4px 14px">FINAL D-21</div>
  <div class="abs bb" style="left:40px;top:136px;font-size:20px;letter-spacing:.2em">SEMI FINAL</div><div class="abs bb" style="left:390px;top:136px;font-size:20px;letter-spacing:.2em">FINAL</div><div class="abs bb" style="left:700px;top:136px;font-size:20px;letter-spacing:.2em">CHAMPION</div>
  ${slot(40, 166, 280, RK[0][0], RK[0][1], 1)}${slot(40, 230, 280, RK[3][0], RK[3][1], 0)}${slot(40, 390, 280, RK[1][0], RK[1][1], 1)}${slot(40, 454, 280, RK[2][0], RK[2][1], 0)}
  ${ln(320, 220, 34, 3)}${ln(320, 444, 34, 3)}${ln(352, 220, 3, 227)}${ln(352, 260, 38, 3)}${ln(352, 404, 38, 3)}
  ${slot(390, 234, 260, RK[0][0], RK[0][1], 1)}${slot(390, 378, 260, RK[1][0], RK[1][1], 0)}
  ${ln(650, 260, 26, 3)}${ln(650, 404, 26, 3)}${ln(674, 260, 3, 147)}${ln(674, 332, 26, 3)}
  <div class="abs" style="left:700px;top:262px;width:270px;height:140px;background:#111;color:${Y};text-align:center;padding-top:14px;border:3px solid #111"><div class="bb" style="font-size:20px;letter-spacing:.3em">WINNER</div><div class="k" style="font-size:52px;line-height:1.1;color:#fff">${RK[0][0]}</div><div class="an" style="font-size:22px">${RK[0][1]} PTS</div></div>
  <div class="abs" style="left:700px;top:440px;width:270px"><div class="bb" style="font-size:18px;letter-spacing:.2em">WILD CARD</div>${RK.slice(4).map(r => `<div class="flex" style="height:36px;border-bottom:2px solid #111;gap:8px"><span class="k" style="font-size:20px;flex:1">${r[0]}</span><span class="an" style="font-size:18px">${r[1]}</span></div>`).join('')}</div>
  ${btn(`background:#111;color:${Y};font-family:'Black Han Sans'`, '내 이름을 눌러 배틀 엔트리 (출석 체크)')}`, false);
}

// ───────── AB. 다꾸 스크랩북
{
  const grid = 'linear-gradient(#e6e1d3 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,#e6e1d3 1px,transparent 1px) 0 0/24px 24px,#fffdf6';
  const tape = (x, y, w, rot, col) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:26px;background:repeating-linear-gradient(45deg,${col}cc 0 8px,${col}88 8px 16px);transform:rotate(${rot}deg);opacity:.9"></div>`;
  const hl = c => `background:linear-gradient(transparent 52%,${c} 52% 92%,transparent 92%)`;
  C.ab = shell('AB', `body.AB{background:#f1ebdf;color:#3a3230}.AB .ga{font-family:Gaegu;font-weight:700}.AB .pen{font-family:"Nanum Pen Script"}.AB .hm{font-family:"Hi Melody"}.AB .cv{font-family:Caveat;font-weight:700}
.AB .pol{background:#fff;padding:12px 12px 0;box-shadow:2px 6px 16px #0002;position:absolute}`,
    ['SEASON 2 시안 AB', '다꾸 스크랩북', '모눈종이 · 마스킹테이프 · 폴라로이드 · 형광펜 · 손글씨 · 스티커'],
    '다이어리 꾸미기(다꾸) 감성. 중고등 여학생·학부모 모두 친근하고 따뜻함. 수업 = 오늘의 플래너 체크리스트, 선생님 = 테이프 붙인 폴라로이드, 출석 순위 = 폴라로이드 + 포스트잇 보드.',
    `<div class="abs" style="inset:0;background:${grid}"></div>${tape(120, 14, 130, -3, '#ffb3c7')}
  <div class="abs" style="left:24px;top:48px"><div class="cv" style="font-size:26px;color:#e06b8b">Today's plan ✿</div><div class="ga" style="font-size:44px;line-height:1.1">1/4 월요일</div></div>
  <div class="abs" style="left:24px;right:20px;top:170px">${CL.map((c, i) => `<div class="flex" style="height:70px;gap:12px"><span style="width:24px;height:24px;border:2.5px solid #3a3230;border-radius:5px;flex:none;display:flex;align-items:center;justify-content:center;font-size:20px;color:#e06b8b">${i < 2 ? '✓' : ''}</span>
    <div><span class="ga" style="font-size:26px;${hl(['#ffe27a', '#b8f0d8', '#ffc9d8', '#c9dcff', '#ffe27a'][i])}">${c[2]}</span><div class="pen" style="font-size:22px;opacity:.75;line-height:1">${c[0]} · ${c[3]}쌤 · ${c[4]}홀</div></div></div>`).join('')}</div>
  <div class="abs" style="right:22px;bottom:28px;font-size:46px;transform:rotate(12deg)">⭐</div><div class="abs pen" style="left:26px;bottom:26px;font-size:28px;color:#e06b8b">오늘도 화이팅 ♡</div>`,
    `<div class="abs" style="inset:0;background:${grid}"></div>
  <div class="pol" style="left:30px;top:70px;width:300px;transform:rotate(-3deg)"><div style="height:330px;background:url(${photo}) center/cover"></div><div class="pen" style="font-size:36px;text-align:center;padding:8px 0 12px">키리쌤 재즈 ♡</div></div>
  ${tape(130, 52, 110, 4, '#9fd8ff')}
  <div class="abs ga" style="left:40px;top:510px;font-size:28px;${hl('#ffe27a')}">매주 수 20:50 · A홀</div>
  <div class="abs pen" style="left:44px;top:556px;font-size:28px;color:#e06b8b">같이 춤추자 ~ ✌</div>
  <div class="abs" style="right:24px;top:30px;font-size:40px;transform:rotate(-12deg)">💗</div><div class="abs" style="right:30px;bottom:24px;font-size:36px">🎀</div>`,
    `<div class="abs" style="inset:0;background:${grid}"></div>${tape(380, 10, 220, 2, '#b8f0d8')}
  <div class="abs" style="left:40px;top:30px"><div class="cv" style="font-size:28px;color:#e06b8b">Season 2 ✎</div><div class="ga" style="font-size:52px;line-height:1;${hl('#ffe27a')}">출석왕 보드</div></div>
  <div class="abs pen" style="right:40px;top:44px;font-size:36px;color:#e06b8b;transform:rotate(3deg)">마감까지 D-21 !!</div>
  ${[0, 1, 2].map(i => { const x = [60, 330, 590][i], rot = [-4, 3, -2][i], y = [160, 180, 170][i];
      return `<div class="pol" style="left:${x}px;top:${y}px;width:220px;transform:rotate(${rot}deg)"><div style="height:170px;background:${['#ffe0ea', '#e0f2ff', '#e6f9ef'][i]};display:flex;align-items:center;justify-content:center;font-size:90px">${['👑', '🌟', '🍀'][i]}</div>
      <div style="text-align:center;padding:6px 0 10px"><div class="ga" style="font-size:30px">${i + 1}등 ${RK[i][0]}</div><div class="pen" style="font-size:24px;color:#e06b8b">${RK[i][1]}점</div></div></div>${tape(x + 70, y - 12, 80, rot * 2, ['#ffb3c7', '#9fd8ff', '#ffe27a'][i])}`; }).join('')}
  ${RK.slice(3).map((r, i) => `<div class="abs" style="left:${840 - (i % 2) * 10}px;top:${170 + i * 125}px;width:140px;height:110px;background:${['#fff3a8', '#ffd3e0', '#c8f1dd'][i]};transform:rotate(${[4, -3, 2][i]}deg);box-shadow:2px 4px 8px #0002;padding:10px;text-align:center">
    <div class="ga" style="font-size:20px">${i + 4}등</div><div class="ga" style="font-size:26px">${r[0]}</div><div class="pen" style="font-size:22px">${r[1]}점</div></div>`).join('')}
  ${btn('background:#7fd6b4;color:#3a3230;font-family:Gaegu;font-weight:700;font-size:26px', '내 이름 눌러서 출석 도장 쾅! ✓')}`, false);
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
