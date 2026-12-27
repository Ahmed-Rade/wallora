#!/usr/bin/env python3
"""Download candidates, re-check the live licence, ask you, then add. Needs Pillow.
Commons, WordPress Photo Directory, ESO and ESA download automatically; StockSnap asks for the file you downloaded."""
import html,json,re,subprocess,sys,tempfile,urllib.parse,urllib.request
from pathlib import Path
T=Path(__file__).resolve().parent; OUT=T.parent/"assets/photos"
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"WalloraCurate/1.0 (photo curation script)"}),timeout=90).read()
def other(c):
    """Non-Commons sources: the page must still show the licence. Returns image bytes."""
    page=html.unescape(get(c["page"]).decode("utf-8","replace")); src=c["source"]
    mark={"ESO":"eso.org/public/outreach/copyright","ESA/Webb":"/copyright","ESA/Hubble":"/copyright"}.get(src,"CC0")
    if mark.lower() not in page.lower(): raise ValueError("licence marker not found on page")
    if src=="StockSnap":
        print("Download the original from",c["page"])
        path=input("Path to the downloaded file (Enter to skip): ").strip().strip('"')
        return Path(path).expanduser().read_bytes() if path else None
    u=c.get("download")
    if not u:
        m=re.search(r'href="([^"]*/images/large/[^"]+\.jpg)"',page)
        if not m: raise ValueError("no large JPEG link on page")
        u=urllib.parse.urljoin(c["page"],m.group(1))
    return get(u)
have={p["id"] for p in json.loads((OUT/"photos.json").read_text(encoding="utf-8"))["photos"]}
for c in json.loads((T/"candidates.json").read_text(encoding="utf-8")):
    if c["id"] in have: continue
    try:
        src=c.get("source","Wikimedia Commons"); data=None; live=c["license"]
        if src=="Wikimedia Commons":
            q=urllib.parse.urlencode(dict(action="query",format="json",titles="File:"+c["file"],prop="imageinfo",iiprop="url|extmetadata",iiurlwidth=3200))
            info=next(iter(json.loads(get("https://commons.wikimedia.org/w/api.php?"+q))["query"]["pages"].values()))["imageinfo"][0]
            live=info["extmetadata"].get("LicenseShortName",{}).get("value","")
            if live.lower()!=c["license"].lower(): print("SKIP",c["id"],"live licence is",repr(live),"expected",c["license"]); continue
            data=get(info.get("thumburl") or info["url"])
        else:
            data=other(c)
            if data is None: continue
        with tempfile.TemporaryDirectory() as d:
            f=Path(d)/"src"; f.write_bytes(data)
            print(f'\n{c["id"]}: {c["title"]}\n  {live} | {c["photographer"]}\n  {c["page"]}')
            if input("Opened the page? Licence right, good wallpaper, no close faces or watermark? [y/N] ").strip().lower()!="y": continue
            a=dict(id=c["id"],category=c["category"],title=c["title"],source=src,photographer=c["photographer"],profile=c["profile"],license=c["license"],page=c["page"])
            a["license-url"]=c["licenseUrl"]
            subprocess.run([sys.executable,str(T/"curate.py"),"add",str(f),*[f"--{k}={v}" for k,v in a.items()],"--verified"],check=True)
    except Exception as e: print("FAIL",c["id"],e)
n=len(json.loads((OUT/"photos.json").read_text(encoding="utf-8"))["photos"])
size=sum(f.stat().st_size for f in OUT.rglob("*") if f.is_file())
print(f"\nLibrary: {n} photos, {size/1e6:.1f} MB in assets/photos")
