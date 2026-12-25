#!/usr/bin/env python3
"""محاكاة لعب headless: إقلاع، بدء حقيقي، مشي، قتال، بناء، حفظ،
حركات مفصلية لكل مخلوق، أوفلاين عبر service worker، صفر أخطاء."""
import sys, json, threading, http.server, functools
from playwright.sync_api import sync_playwright

d = sys.argv[1] if len(sys.argv) > 1 else "."
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Q, directory=d))
port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{port}/index.html"
errs, results = [], []
def check(name, ok, detail=""):
    results.append((name, bool(ok), str(detail)))
    print(("PASS " if ok else "FAIL ") + name, detail)

with sync_playwright() as p:
    b = p.chromium.launch(
        executable_path="/home/hatch/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome",
        args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox",
              "--autoplay-policy=no-user-gesture-required"])
    ctx = b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True,
        user_agent="Mozilla/5.0 (Linux; Android 14; SM-A165F) AppleWebKit/537.36 Chrome/126 Mobile Safari/537.36")
    pg = ctx.new_page()
    pg.on("console", lambda m: errs.append(f"console {m.type}: {m.text}") if m.type == "error" else None)
    pg.on("response", lambda r: errs.append(f"http{r.status}: {r.url}") if r.status >= 400 else None)
    pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))

    pg.goto(base, wait_until="domcontentloaded", timeout=90000)
    pg.wait_for_timeout(6000)
    check("menu visible", pg.evaluate("!document.getElementById('menu').classList.contains('hidden')"))
    check("touch-ui hidden in menu",
          pg.evaluate("document.getElementById('touch-ui').classList.contains('hidden')"))
    pg.tap("#btn-start", timeout=90000)
    pg.wait_for_timeout(5000)
    check("hud after start", pg.evaluate("!document.getElementById('hud').classList.contains('hidden')"))
    check("touch-ui shown in game",
          pg.evaluate("!document.getElementById('touch-ui').classList.contains('hidden')"))

    # حلقة اللعبة تعمل فعلًا (إطارات تتقدم)
    f0 = pg.evaluate("window.__vxFrames || 0")
    try:
        pg.wait_for_function(f"(window.__vxFrames||0) > {f0} + 3", timeout=90000, polling=500)
        frames_ok = True
    except Exception:
        frames_ok = False
    check("game loop frames advance", frames_ok, f"from {f0}")

    # مشي: خطوات حتمية عبر كود حركة اللاعب الحقيقي (بيئة swiftshader شحيحة الإطارات)
    walk = pg.evaluate("""() => {
      const i = __vx.i, p0 = [i.pos.x, i.pos.z];
      i.joy.y = -1;
      for (let n = 0; n < 90; n++) i.update(1/30);
      i.joy.y = 0;
      return {dist: Math.hypot(i.pos.x-p0[0], i.pos.z-p0[1]), y: i.pos.y,
              ground: __vx.b(i.pos.x, i.pos.z)};
    }""")
    check("player walks", walk["dist"] > 3, walk)
    check("player grounded", abs(walk["y"] - walk["ground"] - 1.7) < .6, walk)

    # قتال: مومياء أمام اللاعب، هجوم حتى القتل والذهب
    fight = pg.evaluate("""() => {
      const i = __vx.i, v = __vx.v;
      for (const c of v.list) __vx.k.remove(c.mesh); v.list = [];
      const fx = -Math.sin(i.yaw), fz = -Math.cos(i.yaw);
      v.add('mummy', i.pos.x + fx*2.2, i.pos.z + fz*2.2, __vx.b(i.pos.x, i.pos.z));
      const m = v.list[v.list.length-1]; m.speed = 0;
      const gold0 = i.gold, hp0 = m.hp;
      for (let n = 0; n < 8 && !m.dead; n++) {
        i.atkCd = 0; __vx.attack();
        v.update(1/30, i, false, false, () => {}, () => {});
      }
      return {hp0, dead: !!m.dead, goldGain: i.gold - gold0, kills: i.kills};
    }""")
    check("attack kills mummy + gold", fight["dead"] and fight["goldGain"] > 0, fight)

    # بناء: وضع البناء ووضع حجر (أعد المحاولة حتى تُولَّد قطعة الأرض تحت اللاعب؛
    # في swiftshader قد يتأخر توليد الـchunks فلا يصيب شعاع البناء شيئًا أول مرة)
    build = {"before": 0, "after": 0, "buildMode": False}
    for _attempt in range(30):
        build = pg.evaluate("""() => {
          const i = __vx.i;
          if (!i.buildMode) i.toggleBuild();
          const before = i.placed.length;
          for (const pitch of [-0.35, -0.45, -0.55, -0.3, -0.8, -1.1]) {
            for (const dyaw of [0, 0.8, -0.8, 1.6, 3.1]) {
              i.pitch = pitch; i.yaw += dyaw; i.update(1/30); i.placeBlock();
              if (i.placed.length > before) break;
            }
            if (i.placed.length > before) break;
          }
          return {before, after: i.placed.length, buildMode: i.buildMode};
        }""")
        if build["after"] > build["before"]:
            break
        pg.wait_for_timeout(2000)
    check("build places block", build["after"] > build["before"], build)

    # حركات مفصلية: كل نوع يتحرك نحو اللاعب، المفاصل تتغير والأرجل متقابلة
    anim = pg.evaluate("""() => {
      const i = __vx.i, v = __vx.v, out = {};
      i.hp = 100;
      for (const tp of ['mummy','camel','hyena','croc','ibis','scarab','scorpion','boss']) {
        for (const c of v.list) __vx.k.remove(c.mesh); v.list = [];
        v.add(tp, i.pos.x, i.pos.z - 8, __vx.b(i.pos.x, i.pos.z - 8));
        const c = v.list[v.list.length-1];
        c.dmg = 0; c.hp = 99999; c.t = 1e9; c.ang = Math.PI/2;
        const j = c.mesh.userData.j;
        const legA = j.legL || j.legFL || j.legs[0];
        const legB = j.legR || j.legFR || j.legs[3];
        const samples = [];
        for (let n = 0; n < 110; n++) {
          v.update(1/30, i, tp === 'hyena', tp === 'scorpion', () => {}, () => {});
          if (n % 2 === 0) samples.push([
            Math.abs(legA.j.rotation.x) >= Math.abs(legA.j.rotation.y) ? legA.j.rotation.x : legA.j.rotation.y,
            Math.abs(legB.j.rotation.x) >= Math.abs(legB.j.rotation.y) ? legB.j.rotation.x : legB.j.rotation.y,
            c.mesh.position.x, c.mesh.position.z]);
        }
        const moved = Math.hypot(samples[samples.length-1][2]-samples[0][2],
                                 samples[samples.length-1][3]-samples[0][3]);
        const rangeA = Math.max(...samples.map(s=>s[0])) - Math.min(...samples.map(s=>s[0]));
        const opp = samples.filter(s => Math.abs(s[0]) > .12 && Math.abs(s[1]) > .12)
                           .filter(s => Math.sign(s[0]) !== Math.sign(s[1])).length;
        const nan = samples.some(s => s.some(x => !isFinite(x)));
        out[tp] = {moved: +moved.toFixed(2), legRange: +rangeA.toFixed(2), opposite: opp, nan};
      }
      return out;
    }""")
    for tp, r in anim.items():
        check(f"anim {tp}", r["moved"] > .4 and r["legRange"] > .25 and r["opposite"] >= 2 and not r["nan"], r)

    # قروي يمشي وأذرعه تتأرجح عكس أرجله
    npc = pg.evaluate("""() => {
      const vil = __vx.Xe(8018570);
      vil.position.set(__vx.i.pos.x, __vx.b(__vx.i.pos.x, __vx.i.pos.z - 6), __vx.i.pos.z - 6);
      __vx.k.add(vil);
      __vx.v.npcs.push({mesh: vil, hx: vil.position.x, hz: vil.position.z + 10,
        t: 0, speed: 1.6, name: 't', phrase: '', ang: Math.PI/2});
      const j = vil.userData.j, s = [];
      for (let n = 0; n < 110; n++) {
        __vx.v.update(1/30, __vx.i, false, false, () => {}, () => {});
        if (n % 5 === 0) s.push([j.legL.j.rotation.x, j.armL.j.rotation.x, vil.position.z]);
      }
      __vx.k.remove(vil);
      __vx.v.npcs = __vx.v.npcs.filter(o => o.mesh !== vil);
      return {moved: +(s[s.length-1][2]-s[0][2]).toFixed(2),
              legRange: +(Math.max(...s.map(x=>x[0]))-Math.min(...s.map(x=>x[0]))).toFixed(2),
              armRange: +(Math.max(...s.map(x=>x[1]))-Math.min(...s.map(x=>x[1]))).toFixed(2)};
    }""")
    check("villager walk + arm swing", npc["moved"] > .4 and npc["legRange"] > .3 and npc["armRange"] > .25, npc)

    # حفظ تلقائي ثم متابعة: انتظر حتى يعكس الحفظ ذهب ما بعد القتال
    # (الحفظ الأول قد يُكتب من القائمة قبل بدء اللعب، فلا يكفي وجوده)
    gold_before = pg.evaluate("__vx.i.gold")
    saved_ok = False
    for _attempt in range(60):
        if pg.evaluate(
                f"""() => {{ const s = localStorage.getItem('pharaoh-world-save');
                             return !!(s && JSON.parse(s).p.gold === {gold_before}); }}"""):
            saved_ok = True
            break
        pg.wait_for_timeout(3000)
    saved = pg.evaluate("localStorage.getItem('pharaoh-world-save')")
    check("autosave written (post-fight gold)", saved_ok, (saved or "")[:80])
    pg.reload(wait_until="domcontentloaded", timeout=90000)
    pg.wait_for_function(
        "!document.getElementById('btn-continue').classList.contains('hidden')",
        timeout=90000, polling=500)
    check("continue button after reload",
          pg.evaluate("!document.getElementById('btn-continue').classList.contains('hidden')"))
    pg.tap("#btn-continue", timeout=90000)
    pg.wait_for_timeout(5000)
    gold_after = pg.evaluate("__vx.i.gold")
    check("save restored (gold)", gold_after == gold_before, f"{gold_before} -> {gold_after}")

    # أداء: مكالمات رسم ومثلثات
    perf = pg.evaluate("""() => ({calls: __vx.vt.info.render.calls,
        tris: __vx.vt.info.render.triangles,
        creatures: __vx.v.list.length, npcs: __vx.v.npcs.length})""")
    check("draw calls sane for A16", 0 < perf["calls"] < 650, perf)

    # أوفلاين: قطع الشبكة وإعادة تحميل من service worker
    sw = pg.evaluate("navigator.serviceWorker.controller ? 'controlled' : 'none'")
    ctx.set_offline(True)
    cache_keys = pg.evaluate('''async () => {
        const ks = await caches.keys(); const out = {};
        for (const k of ks) { const c = await caches.open(k);
          out[k] = (await c.keys()).map(r => new URL(r.url).pathname.split('/').pop()); }
        return out; }''')
    print("SW caches:", cache_keys)
    try:
        pg.reload(wait_until="domcontentloaded", timeout=60000)
        pg.wait_for_function(
            "!document.getElementById('menu').classList.contains('hidden')", timeout=90000)
        offline_ok = True
    except Exception as e:
        offline_ok = False
        errs.append(f"offline reload: {e}")
    check("offline boot via SW", offline_ok, f"sw={sw}")
    ctx.set_offline(False)
    b.close()
srv.shutdown()
check("zero console/page errors", len(errs) == 0, errs[:6])
failed = [r for r in results if not r[1]]
print(json.dumps({"passed": len(results)-len(failed), "failed": len(failed),
                  "failures": [f[0] for f in failed]}, ensure_ascii=False))
sys.exit(1 if failed else 0)
