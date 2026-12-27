#!/usr/bin/env python3
"""Shrink the downloaded photos in place: full max 2400px WebP q80, thumb 400px. Needs Pillow. Safe to run again."""
import base64,io,json,re
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).resolve().parent.parent; OUT=ROOT/"assets/photos"
db=json.loads((OUT/"photos.json").read_text(encoding="utf-8"))
if not db["photos"]: raise SystemExit("No photos in photos.json. Run fetch_candidates.py first.")
size=lambda: sum(f.stat().st_size for f in OUT.rglob("*") if f.is_file())
def webp(im,side,q):
    c=im.copy(); c.thumbnail((side,side)); b=io.BytesIO(); c.save(b,"WEBP",quality=q,method=6); return b.getvalue()
before=size()
for p in db["photos"]:
    full=ROOT/p["full"]; pid=p["id"]
    data=re.search(r'base64,([A-Za-z0-9+/=]+)',full.read_text()).group(1)
    im=Image.open(io.BytesIO(base64.b64decode(data)))
    if max(im.size)>2400 or im.format!="WEBP":
        out=base64.b64encode(webp(im.convert("RGB"),2400,80)).decode()
        full.write_text(f'(window.WALLORA_FULL=window.WALLORA_FULL||{{}})["{pid}"]="data:image/webp;base64,{out}";\n')
    old=ROOT/p["thumb"]; new=OUT/"thumb"/f"{pid}.webp"
    new.write_bytes(webp(im.convert("RGB"),400,75))
    if old!=new and old.exists(): old.unlink()
    p["thumb"]=f"assets/photos/thumb/{pid}.webp"
text=json.dumps(db,ensure_ascii=False,indent=1)
(OUT/"photos.json").write_text(text+"\n",encoding="utf-8")
(OUT/"photos-data.js").write_text("window.WALLORA_PHOTOS="+json.dumps(db["photos"],ensure_ascii=False).replace("</","<\\/")+";\n",encoding="utf-8")
print(f"{len(db['photos'])} photos: {before/1e6:.1f} MB -> {size()/1e6:.1f} MB. Now run build.sh.")
