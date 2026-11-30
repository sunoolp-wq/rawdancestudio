"""12월·1월 휴무 안내 이미지 (12월 시간표와 같은 겨울·눈 디자인)
원장님 2026-12-01: 파주 공지 참고 "12/25 크리스마스 휴무, 1/1 신정 휴무, 1/2 학원 자체 휴무" → 수원은 1/2가 토요일이라 토요일반 쉼
사용: python3 make_holiday.py → notice-feed.png(1080x1350), notice-story.png(1080x1920)"""
import json, random, subprocess
from pathlib import Path
HERE = Path(__file__).parent
DAYS = [("12.25", "FRI", "금", "크리스마스 휴무", "2026"), ("01.01", "FRI", "금", "신정 휴무", "2027"), ("01.02", "SAT", "토", "토요일반 휴무", "2027")]
FMT = {"feed": dict(H=1350, OY=0), "story": dict(H=1920, OY=250)}
FLAKE = '<svg viewBox="-50 -50 100 100"><g stroke="currentColor" stroke-width="5" stroke-linecap="round" fill="none">' + "".join(
    f'<g transform="rotate({a})"><line x1="0" y1="0" x2="0" y2="-44"/><line x1="0" y1="-26" x2="-11" y2="-36"/><line x1="0" y1="-26" x2="11" y2="-36"/><line x1="0" y1="-12" x2="-8" y2="-19"/><line x1="0" y1="-12" x2="8" y2="-19"/></g>'
    for a in range(0, 360, 60)) + '</g></svg>'

def page(H, OY):
    random.seed(5); sn = []
    for _ in range(170):
        x, y, r = random.uniform(0, 1080), random.uniform(0, H), random.choice([1.2, 1.6, 2, 2.4, 3, 3.6])
        o = random.uniform(.25, .85) * (0.12 if 430 + OY < y < 1100 + OY and 60 < x < 1020 else 1)
        sn.append(f'<i style="left:{x:.0f}px;top:{y:.0f}px;width:{r*2:.1f}px;height:{r*2:.1f}px;opacity:{o:.2f};filter:blur({0 if r<2.4 else .6}px)"></i>')
    fk = "".join(f'<div class="fk" style="left:{x}px;top:{y+OY}px;width:{s}px;height:{s}px;opacity:{o}">{FLAKE}</div>'
                 for x, y, s, o in [(620, 92, 34, .4), (880, 200, 26, .5), (960, 330, 22, .4), (1030, 700, 34, .22), (8, 820, 30, .22)])
    cards = "".join(f'''<div class="c" style="--d:{i}"><div class="dt"><small>{yr}</small>{d}</div>
      <div class="wd">{w}<small>{k}</small></div><div class="lb">{lb}</div></div>''' for i, (d, w, k, lb, yr) in enumerate(DAYS))
    import datetime as dt
    off = {"2026-12-25": "휴무", "2027-01-01": "휴무", "2027-01-02": "토요일반"}
    cal = "".join(f'<div class="wh{" su" if i==6 else ""}">{w}</div>' for i, w in enumerate(["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]))
    d0 = dt.date(2026, 12, 21)
    for k in range(14):
        d = d0 + dt.timedelta(k); key = d.isoformat()
        mo = f'<small>{d.month}월</small>' if k == 0 or d.day == 1 else ''
        cls = "cd" + (" off" if key in off else "") + (" su" if d.weekday() == 6 else "")
        cal += f'<div class="{cls}">{mo}<b>{d.day}</b>' + (f'<em>{off[key]}</em>' if key in off else '') + '</div>'
    return f"""<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>
*{{box-sizing:border-box;margin:0;padding:0}}html,body{{width:1080px;height:{H}px}}
body{{background:linear-gradient(180deg,#5a0d18 0%,#3a0710 48%,#24050b 100%);color:#f3f7ff;font-family:Montserrat,"Noto Sans KR",sans-serif;position:relative;overflow:hidden}}
.g1{{position:absolute;width:1300px;height:1300px;border-radius:50%;right:-700px;top:-720px;background:radial-gradient(circle,rgba(255,120,100,.45),rgba(255,120,100,0) 62%)}}
.g2{{position:absolute;width:1100px;height:1100px;border-radius:50%;left:-600px;bottom:-640px;background:radial-gradient(circle,rgba(255,196,120,.24),rgba(255,196,120,0) 62%)}}
.sn{{position:absolute;inset:0}}.sn i{{position:absolute;border-radius:50%;background:#fff;box-shadow:0 0 6px rgba(255,255,255,.7)}}
.fk{{position:absolute;color:#ffe9e0}}.fk svg{{width:100%;height:100%;filter:drop-shadow(0 0 6px rgba(255,215,200,.7))}}
.drift{{position:absolute;left:-40px;right:-40px;bottom:-60px;height:150px;border-radius:50% 50% 0 0/100% 100% 0 0;background:radial-gradient(ellipse at 50% 0%,rgba(255,236,228,.16),rgba(255,236,228,0) 70%)}}
.top{{position:absolute;left:64px;right:64px;top:{56+OY}px;display:flex;justify-content:space-between;align-items:flex-start}}
.top img{{height:40px}}.top .r{{text-align:right;font-size:14px;font-weight:600;letter-spacing:.32em;line-height:1.8;color:#f0c6bd;margin-right:-.32em}}
.hero{{position:absolute;left:58px;top:{140+OY}px}}
.hero .n{{font-weight:800;font-style:italic;font-size:112px;line-height:.9;letter-spacing:-.04em;color:transparent;-webkit-text-stroke:3px #ffe0d4;text-shadow:0 0 28px rgba(255,150,120,.5)}}
.hero h1{{margin-top:14px;font-family:"Noto Sans KR";font-weight:900;font-size:62px;letter-spacing:-.03em;line-height:1}}
.hero em{{display:inline-block;margin-top:16px;font-style:normal;font-size:15px;font-weight:700;letter-spacing:.28em;color:#5a0d18;background:#ffd27a;padding:6px 14px;border-radius:20px}}
.cal{{position:absolute;left:64px;right:64px;top:{450+OY}px;display:grid;grid-template-columns:repeat(7,1fr);gap:8px}}
.wh{{text-align:center;font-size:16px;font-weight:700;letter-spacing:.18em;color:#f0c6bd;padding-bottom:2px}}
.cd{{height:100px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid rgba(255,200,190,.16);position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center}}
.cd b{{font-size:34px;font-weight:700;color:#f5d6cf;line-height:1}}.cd small{{position:absolute;left:10px;top:7px;font-family:"Noto Sans KR";font-size:13px;font-weight:700;color:#ffd27a}}
.wh.su,.cd.su b{{opacity:.45}}
.cd.off{{background:linear-gradient(160deg,#ff5a5f,#c81e33);border:2px solid #ffd27a;box-shadow:0 0 22px rgba(255,90,95,.55)}}
.cd.off b{{color:#fff;font-weight:800}}.cd.off small{{color:#fff3c4}}
.cd.off em{{font-style:normal;font-family:"Noto Sans KR";font-size:17px;font-weight:900;color:#fff;margin-top:5px;text-align:center;line-height:1.15}}
.list{{position:absolute;left:64px;right:64px;top:{740+OY}px;display:flex;flex-direction:column;gap:14px}}
.c{{height:104px;border-radius:18px;display:flex;align-items:center;padding:0 40px;gap:34px;position:relative;overflow:hidden;
  background:linear-gradient(160deg,rgba(255,90,90,.30),rgba(255,90,90,.10) 70%);border:1px solid rgba(255,180,165,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 8px 24px rgba(0,0,0,.25)}}
.c:before{{content:"";position:absolute;left:-10%;right:-10%;top:-2px;height:8px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent);filter:blur(2px);border-radius:50%;opacity:.55}}
.dt{{width:250px;flex:none;font-weight:800;font-size:56px;letter-spacing:-.02em;line-height:1}}
.dt small{{display:block;font-size:13px;font-weight:700;letter-spacing:.3em;color:#ffd27a;margin-bottom:4px}}
.wd{{width:96px;flex:none;font-size:26px;font-weight:800;letter-spacing:.1em;color:#ffd27a;display:flex;flex-direction:column}}
.wd small{{font-family:"Noto Sans KR";font-size:17px;font-weight:500;color:#d9a39a;letter-spacing:0;margin-top:2px}}
.lb{{font-family:"Noto Sans KR";font-weight:900;font-size:38px;letter-spacing:-.03em}}
.note{{position:absolute;left:64px;right:64px;top:{1110+OY}px;font-family:"Noto Sans KR";font-size:24px;font-weight:500;color:#f0c6bd;line-height:1.6}}
.ft{{position:absolute;left:64px;right:64px;top:{1210+OY}px;display:flex;justify-content:space-between;align-items:flex-end}}
.ft .q{{font-family:"Noto Sans KR";font-size:20px;font-weight:500;color:#f5d6cf;line-height:1.6}}.ft .q b{{font-family:Montserrat;font-weight:700;font-size:22px;color:#fff}}
.ft .s{{font-size:15px;font-weight:600;color:#d9a39a;letter-spacing:.08em}}
</style></head><body><div class="g1"></div><div class="g2"></div><div class="drift"></div><div class="sn">{"".join(sn)}</div>{fk}
<div class="top"><img src="raw-logo.png"><div class="r">SUWON<br>HOLIDAY NOTICE</div></div>
<div class="hero"><div class="n">HOLIDAY</div><h1>휴무 안내</h1><em>❄ MERRY CHRISTMAS &amp; HAPPY NEW YEAR</em></div>
<div class="cal">{cal}</div>
<div class="list">{cards}</div>
<div class="note">위 날짜를 빼고는 시간표대로 수업해요.</div>
<div class="ft"><div class="q">문의 <b>031-225-6600</b><br>카카오톡 '로우댄스수원점학원'</div><div class="s">@rawdance_suwon</div></div>
</body></html>"""

files = []
for f, v in FMT.items():
    (HERE / f"notice-{f}.html").write_text(page(**v), encoding="utf-8"); files.append((f"notice-{f}", v["H"]))
js = """const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [n,h] of %s){const p=await b.newPage({viewport:{width:1080,height:h}});await p.goto('file://'+%s+'/'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:%s+'/'+n+'.png'});await p.close();}await b.close();})();""" % (
    json.dumps(files), json.dumps(str(HERE)), json.dumps(str(HERE)))
subprocess.run(["node", "-e", js], check=True)
print("\n".join(str(HERE / f"{n}.png") for n, _ in files))
