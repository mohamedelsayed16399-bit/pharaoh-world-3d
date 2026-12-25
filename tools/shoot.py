import sys, json, threading, http.server, functools
from playwright.sync_api import sync_playwright
# usage: shoot.py <dir> <prefix> [scenario,...]
d, prefix = sys.argv[1], sys.argv[2]
scen = (sys.argv[3].split(",") if len(sys.argv) > 3
        else ["menu","game","lineup","walk","pyramid","temple","village"])
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=d)
class Q(handler.__class__ if False else http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0),
    functools.partial(Q, directory=d))
port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{port}/index.html"
QUERIES = {
 "menu": ("", 5000),
 "game": ("?auto&touch&t=0.36", 7000),
 "lineup": ("?auto&touch&t=0.36&shot=lineup", 8000),
 "walk": ("?auto&touch&t=0.36&shot=walk", 6500),
 "pyramid": ("?auto&touch&t=0.36&shot=pyramid", 9000),
 "temple": ("?auto&touch&t=0.36&shot=temple", 9000),
 "village": ("?auto&touch&t=0.36&shot=village", 9000),
 "night": ("?auto&touch&t=0.86&shot=lineup", 8000),
}
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/home/hatch/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome",
        args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--no-sandbox",
              "--autoplay-policy=no-user-gesture-required"])
    for name in scen:
        q, wait = QUERIES[name]
        pg = b.new_page(viewport={"width":390,"height":844}, device_scale_factor=1,
            is_mobile=True, has_touch=True,
            user_agent="Mozilla/5.0 (Linux; Android 14; SM-A165F) AppleWebKit/537.36 Chrome/126 Mobile Safari/537.36")
        pg.on("console", lambda m, n=name: errs.append(f"{n} {m.type}: {m.text}") if m.type == "error" else None)
        pg.on("response", lambda r, n=name: errs.append(f"{n} http{r.status}: {r.url}") if r.status >= 400 else None)
        pg.on("pageerror", lambda e, n=name: errs.append(f"{n} pageerror: {e}"))
        pg.goto(base + q, wait_until="load", timeout=60000)
        pg.wait_for_timeout(wait)
        pg.screenshot(path=f"{prefix}-{name}.png", timeout=180000)
        try:
            info = pg.evaluate("""() => window.__vx ? {
              pos:[__vx.i.pos.x,__vx.i.pos.y,__vx.i.pos.z].map(v=>Math.round(v)),
              creatures:__vx.v.list.map(c=>c.type), npcs:__vx.v.npcs.length,
              calls:__vx.vt.info.render.calls, tris:__vx.vt.info.render.triangles} : null""")
        except Exception as e:
            info = f"eval fail {e}"
        print(name, json.dumps(info, ensure_ascii=False))
        pg.close()
    b.close()
srv.shutdown()
print("ERRORS:", json.dumps(errs, ensure_ascii=False))
