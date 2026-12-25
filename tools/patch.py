#!/usr/bin/env python3
"""تطبيق الترقية البصرية على game.js من النسخة الأصلية (قابل لإعادة التشغيل)."""
import re, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
orig = root / "tools" / "game.orig.js"
if not orig.exists():
    orig.write_text((root / "game.js").read_text())
src = orig.read_text()
helpers = (root / "tools" / "vx-helpers.js").read_text()
builders = (root / "tools" / "vx-builders.js").read_text()
extra = (root / "tools" / "vx-extra.js").read_text()

def span(s, start):
    """من أول { بعد start إلى القوس المقابل (مع تجاهل النصوص والتعليقات)."""
    i = s.index("{", start); depth = 0; j = i
    while j < len(s):
        c = s[j]
        if c in "\"'`":
            q = c; j += 1
            while j < len(s) and s[j] != q:
                if s[j] == "\\": j += 1
                j += 1
        elif c == "/" and j + 1 < len(s) and s[j+1] == "*":
            j = s.index("*/", j) + 1
        elif c == "/" and j + 1 < len(s) and s[j+1] == "/":
            j = s.index("\n", j)
        elif c == "{": depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0: return i, j + 1
        j += 1
    raise ValueError("unbalanced")

def extract(s, name):
    m = re.search(r"function " + re.escape(name) + r"\s*\(", s)
    assert m, f"function {name} not found in builders"
    a, b = span(s, m.start())
    return s[m.start():b]

def replace_fn(s, name, new_text):
    m = re.search(r"function " + re.escape(name) + r"\s*\(", s)
    assert m, f"function {name} not found in game.js"
    a, b = span(s, m.start())
    return s[:m.start()] + new_text + s[b:]

# 1) إدخال المساعدات قبل أول باني دعائم
assert "function Pe(" in src
extra_fns = "\n".join(extract(builders, n) for n in
    ["vxHumanoid", "vxQuadLeg", "vxTuft", "vxReeds", "vxBush", "vxFalcon"])
src = src.replace("function Pe(", helpers + "\n" + extra + "\n" + extra_fns + "\nfunction Pe(", 1)

# 2) دالة التلوين: مقياس UV حسب الحجم + تفاوت لوني خفيف
colorize = '''function $(e,t){e.index&&(e=e.toNonIndexed());
 e.computeBoundingBox();let bb=e.boundingBox,sz=new f.Vector3();bb.getSize(sz);
 let sc=Math.max(sz.x,sz.y,sz.z)/2.6,uv=e.attributes.uv;
 if(uv&&sc>0)for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*sc,uv.getY(i)*sc);
 Dt.setHex(t);let o=e.attributes.position.count,n=new Float32Array(o*3),pos=e.attributes.position;
 for(let s2=0;s2<o;s2++){let j2=.93+je(Math.round(pos.getX(s2)*3.1),
   Math.round((pos.getY(s2)+pos.getZ(s2))*3.1))*.14;
  n[s2*3]=Dt.r*j2;n[s2*3+1]=Dt.g*j2;n[s2*3+2]=Dt.b*j2;}
 return e.setAttribute("color",new f.BufferAttribute(n,3)),e}'''
src = replace_fn(src, "$", colorize)

# 3) استبدال البنّائين والأرض
for name in ["Pe","Ae","Fe","Gt","ae","_t","re","ce","Ne","Oe",
             "We","Ve","qe","Ke","Xe","Ye","Ue","$e","Je","Ze","Jo",
             "Fo","os","ts","bo","Go","io"]:
    src = replace_fn(src, name, extract(builders, name))

# 4) الصقر
m = re.search(r"var F=\(\(\)=>\{", src); assert m
a, b = span(src, m.start())
assert src[b:b+3] == ")()", src[b:b+10]
src = src[:m.start()] + "var F=vxFalcon();" + src[b+3:]

# 5) استبدالات نصية مؤكدة
def rep(old, new, cnt=1):
    global src
    assert src.count(old) >= cnt, f"anchor missing: {old[:80]}"
    src = src.replace(old, new, cnt)

rep("var Lo=new B.MeshLambertMaterial({vertexColors:!0}),no=new B.MeshLambertMaterial({vertexColors:!0});",
    "var Lo=new B.MeshLambertMaterial({vertexColors:!0,map:vxTexGrain}),"
    "no=new B.MeshLambertMaterial({vertexColors:!0,map:vxTexGrain});")
rep("this.caveDark=0}isNight()", "this.caveDark=0;vxSkyInit(this,t)}isNight()")
rep("update(t,o,n){this.time=", "update(t,o,n){vxSkyUpdate(this,o);this.time=")
rep('g.material.opacity=this.weather==="sandstorm"?.15:.7)',
    'vxCloudMat.opacity=this.weather==="sandstorm"?.15:.82)')
rep("vt.setPixelRatio(Math.min(devicePixelRatio,te?1.5:2));",
    "vt.setPixelRatio(Math.min(devicePixelRatio,te?1.5:2));"
    "vt.toneMapping=d.ACESFilmicToneMapping;vt.toneMappingExposure=1.3;")
rep("k.add(c.terrain),c.props&&k.add(c.props),Me===\"high\"&&(c.terrain.receiveShadow=!0),gt.set(h,c)",
    "k.add(c.terrain),c.props&&k.add(c.props),c.props2&&k.add(c.props2),gt.set(h,c)")
rep("r.props&&(k.remove(r.props),r.props.geometry.dispose()),gt.delete(a)",
    "r.props&&(k.remove(r.props),r.props.geometry.dispose()),"
    "r.props2&&(k.remove(r.props2),r.props2.geometry.dispose()),gt.delete(a)")
# حركة القرويين والمخلوقات
rep("c.mesh.rotation.y=-c.ang+Math.PI/2,c.mesh.position.distanceTo(o.pos)>130",
    "c.mesh.rotation.y=-c.ang+Math.PI/2,vxAnim(c,t),c.mesh.position.distanceTo(o.pos)>130")
rep('c.type==="camel"&&l.userData.legs){let A=Math.sin(performance.now()*.006+c.ang);'
    'l.userData.legs.forEach((C,g)=>C.rotation.x=(g%2?A:-A)*.5)}',
    '1){vxAnim(c,t)}')
rep("w[0].rotation.z=T,w[1].rotation.z=-T}}",
    "w[0].rotation.z=T,w[1].rotation.z=-T,vxAnim(c,t)}}")
rep("q.life-=e,q.g.userData.orb.position.y=4.2+",
    "q.life-=e,vxAnim(q.g.userData.merchant,e),q.g.userData.orb.position.y=3.05+")
rep("_.position.y=b(_.position.x,_.position.z)+",
    "vxAnim({mesh:_},e),_.position.y=b(_.position.x,_.position.z)+")
rep("t.wr.rotation.z=-Math.sin(t.t*14)*.6;",
    "t.wr.rotation.z=-Math.sin(t.t*14)*.6;vxAnim(F,e);")
rep("function as(){if(!i.mount)return;let e=i.mount;"
    "e.position.set(i.pos.x,b(i.pos.x,i.pos.z),i.pos.z),e.rotation.y=i.yaw+Math.PI;"
    "let t=Math.sin(performance.now()*.012);"
    "e.userData.legs&&e.userData.legs.forEach((o,n)=>o.rotation.x=(n%2?t:-t)*.6)}",
    "function as(e2){if(!i.mount)return;let e=i.mount;"
    "e.position.set(i.pos.x,b(i.pos.x,i.pos.z),i.pos.z),e.rotation.y=i.yaw+Math.PI;"
    "vxAnim({mesh:e},e2||.016)}")
rep("as(),!i.inCave", "as(e),!i.inCave")
# صندوق الكنز والجعران: ارتفاعات تناسب البناء الجديد
rep("o.g.children[1].position.y=.85+", "o.g.children[1].position.y=.74+")
rep("a.g.children[1].rotation.z=.5+", "a.g.children[1].rotation.z=.15+")
rep("a.g.children[2].rotation.z=-.5-", "a.g.children[2].rotation.z=-.15-")
# مشهد القائمة + سيف منظور أول
rep("xo=e,!(!yt||wt)&&(", "xo=e,(!yt?vxMenu(t):(!(!yt||wt)&&(")
# إغلاق القوس الإضافي + تحديث السيف قبل الرسم: نعالج نهاية الحلقة
rep("vt.render(k,It))}requestAnimationFrame(To);",
    "vxVM(t),vt.render(k,It))))}requestAnimationFrame(To);")
# خطاف اللقطات
rep('y.has("boat")', 'y.has("shot")&&setTimeout(()=>vxShot(y.get("shot")),900),y.has("boat")')

rep("this.hemi.intensity=.25+c*.5","this.hemi.intensity=.48+c*.68")
rep("this.amb.intensity=.12+(1-this.caveDark)*.05","this.amb.intensity=.2+(1-this.caveDark)*.06")
rep('if(Tt){x("touch-ui").classList.remove("hidden");','if(Tt){')
rep('kt.textContent="\\u{1FAB2} 0/10";document.body.appendChild(kt)',
    'kt.textContent="\\u{1FAB2} 0/10";kt.style.display="none";document.body.appendChild(kt)')
rep('function ge(e){H.init(),H.startMusic(),x("menu").classList.add("hidden"),x("hud").classList.remove("hidden"),',
    'function ge(e){H.init(),H.startMusic(),x("menu").classList.add("hidden"),x("hud").classList.remove("hidden"),'
    'Tt&&x("touch-ui").classList.remove("hidden"),kt.style.display="",')
(root / "game.js").write_text(src)
print("patched game.js:", len(src), "bytes")
