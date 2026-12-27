#!/usr/bin/env python3
"""Curate Wallora photos. Needs Pillow. Run from anywhere.
  search "nebula"                       list NASA candidates (review each page by hand)
  add FILE --id .. --category .. --title .. --source .. --photographer .. --profile URL
      --license "CC0" --license-url URL --page URL --verified
"""
import argparse,base64,io,json,re,sys,urllib.parse,urllib.request
from pathlib import Path
from PIL import Image,ImageOps
Image.MAX_IMAGE_PIXELS=300_000_000  # observatory originals are very large
ROOT=Path(__file__).resolve().parent.parent; OUT=ROOT/"assets/photos"
CATS="nature sky space animals water flowers architecture planes cities abstract".split()
LICENSES=["Public Domain","CC0","CC BY 2.0","CC BY 3.0","CC BY 4.0","AI-generated"]  # no Unsplash/Pexels/SA/NC/ND
p=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter)
s=p.add_subparsers(dest="cmd",required=True)
s.add_parser("search").add_argument("query")
a=s.add_parser("add"); a.add_argument("file")
for k in "id category title source photographer profile license license-url page".split():
    a.add_argument("--"+k,required=True,choices=CATS if k=="category" else LICENSES if k=="license" else None)
a.add_argument("--verified",action="store_true",help="you opened the page and checked the license")
n=p.parse_args()
if n.cmd=="search":
    u="https://images-api.nasa.gov/search?media_type=image&q="+urllib.parse.quote(n.query)
    for it in json.load(urllib.request.urlopen(u,timeout=30))["collection"]["items"][:20]:
        d=it["data"][0]
        print(f'{d["title"]}\n  credit: {d.get("photographer") or d.get("secondary_creator") or d.get("center")}\n  https://images.nasa.gov/details/{urllib.parse.quote(d["nasa_id"])}')
    sys.exit()
if not n.verified: sys.exit("Refused: open the source page, check the license, then pass --verified.")
if not re.fullmatch(r"[a-z0-9-]+",n.id): sys.exit("id: a-z, 0-9, - only")
for u in (n.profile,n.page,n.license_url):
    if not u.startswith("https://"): sys.exit("URLs must be https: "+u)
im=ImageOps.exif_transpose(Image.open(n.file)).convert("RGB")
if max(im.size)<1600: sys.exit("Too small: long side must be at least 1600px")
def jpg(side,q):
    c=im.copy(); c.thumbnail((side,side)); b=io.BytesIO(); c.save(b,"WEBP",quality=q,method=6); return b.getvalue()
(OUT/"thumb").mkdir(parents=True,exist_ok=True); (OUT/"full").mkdir(exist_ok=True)
(OUT/"thumb"/f"{n.id}.webp").write_bytes(jpg(400,75))
(OUT/"full"/f"{n.id}.js").write_text(f'(window.WALLORA_FULL=window.WALLORA_FULL||{{}})["{n.id}"]="data:image/webp;base64,{base64.b64encode(jpg(1600,80)).decode()}";\n')
db=json.loads((OUT/"photos.json").read_text(encoding="utf-8"))
e=dict(id=n.id,category=n.category,title=n.title,source=n.source,photographer=n.photographer,profile=n.profile,license=n.license,licenseUrl=n.license_url,page=n.page,
  thumb=f"assets/photos/thumb/{n.id}.webp",full=f"assets/photos/full/{n.id}.js",credit=f"{n.title} by {n.photographer}, {n.source}, {n.license}")
e["ai"]=n.license=="AI-generated"
db["photos"]=[x for x in db["photos"] if x["id"]!=n.id]+[e]
text=json.dumps(db,ensure_ascii=False,indent=1)
(OUT/"photos.json").write_text(text+"\n",encoding="utf-8")
(OUT/"photos-data.js").write_text("window.WALLORA_PHOTOS="+json.dumps(db["photos"],ensure_ascii=False).replace("</","<\\/")+";\n",encoding="utf-8")
print("Added",n.id)
