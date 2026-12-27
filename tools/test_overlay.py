#!/usr/bin/env python3
"""Browser test for the text overlay. Needs Playwright + Chromium. Works on a temporary copy of the app."""
import base64,io,json,shutil,sys,tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
APP=Path(__file__).resolve().parent.parent
fails=[]
def check(name,ok): print(("PASS " if ok else "FAIL ")+name); ok or fails.append(name)
with tempfile.TemporaryDirectory() as d, sync_playwright() as pw:
    root=Path(d)/"app"; shutil.copytree(APP,root)
    br=pw.chromium.launch(); pg=br.new_page(viewport={"width":1280,"height":900},accept_downloads=True)
    errors=[]; pg.on("pageerror",lambda e:errors.append(str(e)))
    # a flat grey test photo, injected in the temporary copy only
    png=br.new_page(); png.set_content('<canvas id=c width=900 height=1600></canvas>')
    url=png.evaluate("()=>{const x=c.getContext('2d');x.fillStyle='#456';x.fillRect(0,0,900,1600);return c.toDataURL('image/webp')}"); png.close()
    (root/"assets/photos/full").mkdir(parents=True,exist_ok=True)
    ph=[dict(id="t1",category="sky",title="Test",source="test",photographer="t",profile="https://example.com",license="CC0",licenseUrl="https://example.com",page="https://example.com",thumb="",full="assets/photos/full/t1.js")]
    (root/"assets/photos/photos-data.js").write_text("window.WALLORA_PHOTOS="+json.dumps(ph))
    (root/"assets/photos/full/t1.js").write_text(f'(window.WALLORA_FULL=window.WALLORA_FULL||{{}})["t1"]="{url}";')
    pg.goto((root/"index.html").as_uri()); pg.wait_for_timeout(1200)
    def settle(): pg.wait_for_timeout(700)
    def shot(): return pg.evaluate("()=>document.getElementById('preview').toDataURL()")
    def style(**kw): pg.evaluate("k=>{Object.assign(state.textStyle,k);renderPreview()}",kw); settle()
    def text(s): pg.evaluate("s=>{state.text=s;renderPreview()}",s); settle()
    def export(): return pg.evaluate("()=>renderFullCanvas().toDataURL()")
    for mode in ("generated","photo"):
        if mode=="photo":
            pg.locator("#rxBar button",has_text="Real").click(); pg.wait_for_timeout(1500)
            check("photo mode active",pg.evaluate("()=>!!state.real"))
        text(""); a=shot(); e=export(); text("Hello golden hour"); b=shot()
        check(mode+": text shows in preview",a!=b)
        check(mode+": text is in export",e!=export())
        for k,v in dict(color="#ff0000",opacity=40,shadow=0,x=20,y=30,font="display",size=160).items():
            before=shot(); style(**{k:v}); check(f"{mode}: {k} changes output",before!=shot())
        style(color="",opacity=100,shadow=55,x=50,y=50,font="serif",size=100)
        box=pg.evaluate("()=>textBox"); r=pg.locator("#preview").bounding_box()
        px=r["x"]+(box["x0"]+box["x1"])/2*r["width"]; py=r["y"]+(box["y0"]+box["y1"])/2*r["height"]
        pg.mouse.move(px,py); pg.mouse.down(); pg.mouse.move(px,py+r["height"]*.2,steps=5); pg.mouse.up(); settle()
        check(mode+": drag moves text",abs(pg.evaluate("()=>state.textStyle.y")-70)<3)
        text("في التأني السلامة وفي العجلة الندامة "*3); b=pg.evaluate("()=>textBox")
        check(mode+": long Arabic wraps inside canvas",b["x0"]>=0 and b["x1"]<=1 and b["y0"]>=0 and b["y1"]<=1)
        style(x=96,y=96); b=pg.evaluate("()=>textBox"); check(mode+": clamped at edges",b["x1"]<=1.001 and b["y1"]<=1.001)
        style(x=50,y=50)
    pg.click("#editTextBtn")
    pg.select_option("#quoteSelect","Still waters run deep."); settle()
    check("quote fills text",pg.evaluate("()=>state.text")=="Still waters run deep.")
    r=pg.evaluate("""()=>{state.textStyle.color='#ffd166';state.textStyle.opacity=70;state.textStyle.x=33;state.textStyle.shadow=20;
      const code=settingsCode().replace(/\\|real:.*/,'');state.textStyle.color='';state.textStyle.x=50;delete state.real;applyCode(code);const T=state.textStyle;return [T.color,T.opacity,T.x,T.shadow]}""")
    check("share code round-trip",r==["#ffd166",70,33,20])
    r=pg.evaluate("()=>{const p=settingsCode().split('|');p[18]='serif,100,600,0,0,35,0,87,left';applyCode(p.join('|'));const T=state.textStyle;return [T.x,T.opacity,T.shadow,T.color]}")
    check("old share code still loads",r==[8,100,55,""])
    pg.locator("#rxBar button",has_text="Generated").click(); settle()
    text("keep me"); pg.evaluate("()=>surprise()"); pg.wait_for_timeout(900)
    check("Surprise keeps the caption",pg.evaluate("()=>state.text")=="keep me")
    check("no page errors",not errors); errors and print(errors)
    br.close()
sys.exit(1 if fails else 0)
