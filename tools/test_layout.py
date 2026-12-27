#!/usr/bin/env python3
"""Mobile/desktop layout test: photo UI vs generated UI. Needs Playwright + Chromium.
Uses a temporary copy with a synthetic photo. Optional argument: folder for screenshots."""
import json,shutil,sys,tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
APP=Path(__file__).resolve().parent.parent
SHOTS=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else None
GEN=["#styleGrid","#paletteList","#sizeSearch","#sizeGrid","#seedInput","#randomBtn","#rollBtn","#animateBtn",".seed-chip",
     ".export-row","#qualityInfo",".share-row","#copyBtn","#copyLinkBtn","#presetGrid","#layerGrid","#meshToggleBtn","#photoModeSeg","#designNameInput"]
REAL=["#enhanceBtn","#deviceSelect","#rxInfo .credit"]
fails=[]
def check(name,ok): print(("PASS " if ok else "FAIL ")+name); ok or fails.append(name)
with tempfile.TemporaryDirectory() as d, sync_playwright() as pw:
    root=Path(d)/"app"; shutil.copytree(APP,root); br=pw.chromium.launch()
    p=br.new_page(); p.set_content("<canvas id=c width=900 height=1900></canvas>")
    url=p.evaluate("""()=>{const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,1900);g.addColorStop(0,'#1d2b53');g.addColorStop(.55,'#d9667b');g.addColorStop(.7,'#ffc271');g.addColorStop(.71,'#3a2a44');g.addColorStop(1,'#120d1c');
      x.fillStyle=g;x.fillRect(0,0,900,1900);return c.toDataURL('image/webp')}"""); p.close()
    (root/"assets/photos/full").mkdir(parents=True,exist_ok=True)
    photo=dict(id="t1",category="sky",title="Test gradient",source="test",photographer="Test",profile="https://example.com",license="CC0",licenseUrl="https://example.com",page="https://example.com",thumb="",full="assets/photos/full/t1.js")
    (root/"assets/photos/photos-data.js").write_text("window.WALLORA_PHOTOS="+json.dumps([photo]))
    (root/"assets/photos/full/t1.js").write_text(f'(window.WALLORA_FULL=window.WALLORA_FULL||{{}})["t1"]="{url}";')
    for name,w,h,lang in [("phone",390,844,"en"),("phone",390,844,"ar"),("small",360,640,"en"),("landscape",844,390,"en"),("desktop",1280,850,"en")]:
        tag=f"{name}-{lang}"; touch=name!="desktop"
        ctx=br.new_context(viewport={"width":w,"height":h},has_touch=touch,is_mobile=touch,device_scale_factor=2 if SHOTS else 1,color_scheme="dark")
        pg=ctx.new_page(); errors=[]; pg.on("pageerror",lambda e:errors.append(str(e)))
        pg.goto((root/"index.html").as_uri()); pg.wait_for_timeout(900)
        if lang=="ar": pg.locator("#langBtn").click(); pg.wait_for_timeout(500)
        pg.evaluate("()=>document.querySelectorAll('details.adv').forEach(d=>d.open=true)")
        def mode(i): pg.locator("#rxBar .row").first.locator("button").nth(i).click(); pg.wait_for_timeout(900)
        def visible(sel): return [s for s in sel if pg.locator(s).first.is_visible()]
        def overflow(): return pg.evaluate("()=>document.documentElement.scrollWidth-innerWidth")
        def snap(n):
            if SHOTS: SHOTS.mkdir(parents=True,exist_ok=True); pg.screenshot(path=SHOTS/f"{n}-{tag}.png")
        mode(1)
        check(f"{tag} photo: no generator controls {visible(GEN)}",not visible(GEN))
        check(f"{tag} photo: photo controls shown",len(visible(REAL))==len(REAL) and pg.locator("#editTextBtn").is_visible())
        check(f"{tag} photo: no sideways scroll",overflow()<=0)
        pg.evaluate("()=>scrollTo(0,document.getElementById('rxBar').offsetTop-8)"); snap("real")
        pg.click("#enhanceBtn"); pg.wait_for_timeout(300)
        check(f"{tag} photo: Enhance opens",pg.locator("#rxInfo input[type=range]").is_visible()); pg.click("#enhanceBtn")
        pg.evaluate("()=>{state.text=lang==='ar'?'الصبر مفتاح الفرج':'Still waters run deep.';syncAll()}"); pg.wait_for_timeout(600)
        pg.click("#editTextBtn"); pg.wait_for_timeout(700); snap("edit")
        check(f"{tag} text sheet opens",pg.locator("#textPanel").is_visible())
        c=pg.locator("#preview").bounding_box(); s=pg.locator("#textPanel").bounding_box(); t=pg.evaluate("()=>textBox")
        tx=c["x"]+(t["x0"]+t["x1"])/2*c["width"]; ty=c["y"]+(t["y0"]+t["y1"])/2*c["height"]
        check(f"{tag} text stays visible and draggable beside the sheet",pg.evaluate("([x,y])=>document.elementFromPoint(x,y)?.id",[tx,ty])=="preview")
        pg.click("#textCloseBtn"); check(f"{tag} text sheet closes",not pg.locator("#textPanel").is_visible())
        sizes=pg.evaluate("()=>[...document.querySelectorAll('#deviceSelect option')].map(o=>o.value)")
        pg.select_option("#deviceSelect","galaxys24"); pg.wait_for_timeout(400)
        check(f"{tag} device menu changes size",pg.evaluate("()=>state.size")=="galaxys24" and "story" not in sizes)
        check(f"{tag} photo still showing after size change",pg.evaluate("()=>document.body.classList.contains('photo-ui')"))
        mode(2)
        missing=[x for x in ["#styleGrid","#paletteList","#sizeGrid","#seedInput","#rollBtn","#randomBtn",".export-row"] if not pg.locator(x).first.is_visible()]
        check(f"{tag} generated: controls back {missing}",not missing)
        check(f"{tag} generated: no photo controls {visible(REAL)}",not visible(REAL))
        check(f"{tag} generated: Edit text shown",pg.locator("#editTextBtn").is_visible())
        pg.click("#editTextBtn"); check(f"{tag} generated: text sheet opens",pg.locator("#textPanel").is_visible())
        pg.keyboard.press("Escape"); check(f"{tag} Escape closes sheet",not pg.locator("#textPanel").is_visible())
        pg.click("#animateBtn"); pg.locator("#preview").scroll_into_view_if_needed(); pg.wait_for_timeout(300); f1=pg.evaluate("()=>preview.toDataURL()"); pg.wait_for_timeout(900)
        check(f"{tag} generated: animation draws frames",f1!=pg.evaluate("()=>preview.toDataURL()")); mode(1)
        check(f"{tag} animation stops in photo mode",pg.evaluate("()=>!animating"))
        check(f"{tag} no page errors {errors}",not errors); ctx.close()
    br.close()
sys.exit(1 if fails else 0)
