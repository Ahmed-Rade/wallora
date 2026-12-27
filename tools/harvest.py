#!/usr/bin/env python3
"""Collect wallpaper candidates from Wikimedia Commons (CC0 / PD / CC BY) with live licence data.
Put in wallora/tools/ and run:  python harvest.py
Writes candidates.json (for fetch_candidates.py), harvest-evidence.csv and review.html. Keeps the old list as candidates.bak.json."""
import csv,html,json,re,shutil,urllib.parse,urllib.request
from pathlib import Path
T=Path(__file__).resolve().parent; PER=15
Q=dict(nature="landscape",sky="clouds",space="nebula",animals="bird",water="waves",flowers="flower",architecture="architecture",planes="airliner flight",cities="skyline night",abstract="macro texture")
OK={"cc0":"CC0","public domain":"Public Domain","cc by 2.0":"CC BY 2.0","cc by 3.0":"CC BY 3.0","cc by 4.0":"CC BY 4.0"}
def api(p):
    u="https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(dict(p,action="query",format="json"))
    return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"WalloraCurate/1.0 (photo curation script)"}),timeout=60))
def clean(s): return " ".join(html.unescape(re.sub("<[^>]+>"," ",s or "")).split())
out,seen=[],set()
for cat,kw in Q.items():
    got,by=0,{}
    for pool in ("Featured pictures on Wikimedia Commons","Quality images"):
        more={}
        for _ in range(4):
            if got>=PER: break
            r=api(dict(generator="search",gsrsearch=f'{kw} incategory:"{pool}" filetype:bitmap',gsrnamespace=6,gsrlimit=50,prop="imageinfo",iiprop="url|size|extmetadata",iiurlwidth=400,**more))
            for pg in sorted(r.get("query",{}).get("pages",{}).values(),key=lambda x:x.get("index",0)):
                i=(pg.get("imageinfo") or [{}])[0]; m={k:v.get("value","") for k,v in i.get("extmetadata",{}).items()}
                lic=OK.get(str(m.get("LicenseShortName","")).lower()); w,h=i.get("width",0),i.get("height",0)
                who=clean(m.get("Artist"))[:80]
                if got>=PER or not lic or not who or pg["title"] in seen or max(w,h)<2400 or w>h*1.9 or by.get(who,0)>=3: continue
                if cat=="planes" and str(m.get("DateTimeOriginal",""))[:4]<"2010": continue
                seen.add(pg["title"]); by[who]=by.get(who,0)+1; got+=1
                name=pg["title"][5:]; lu=m.get("LicenseUrl","").replace("http://","https://")
                out.append(dict(id=f"{cat}-{pg['pageid']}",category=cat,file=name,title=name.rsplit(".",1)[0],photographer=who,license=lic,
                  licenseUrl=lu if lu.startswith("https://") else i["descriptionurl"],page=i["descriptionurl"],profile=i["descriptionurl"],size=f"{w}x{h}",thumb=i.get("thumburl","")))
            more=r.get("continue",{})
            if not more: break
    print(cat,got)
old=T/"candidates.json"
if old.exists() and not (T/"candidates.bak.json").exists(): shutil.copy(old,T/"candidates.bak.json")
if old.exists(): out+=[c for c in json.loads(old.read_text(encoding="utf-8")) if c.get("source")]  # keep hand-added sources
old.write_text(json.dumps(out,ensure_ascii=False,indent=1),encoding="utf-8")
with open(T/"harvest-evidence.csv","w",newline="",encoding="utf-8") as f:
    w=csv.DictWriter(f,["id","category","title","photographer","license","licenseUrl","page","size"],extrasaction="ignore"); w.writeheader(); w.writerows(out)
e=html.escape
(T/"review.html").write_text('<meta charset="utf-8"><body style="display:flex;flex-wrap:wrap;gap:8px">'+"".join(f'<figure style="width:200px;margin:0"><a href="{e(c["page"])}"><img loading="lazy" src="{e(c["thumb"])}" width="200"></a><figcaption>{e(c["id"])}<br>{e(c["license"])} · {e(c["photographer"])}</figcaption></figure>' for c in out),encoding="utf-8")
print(len(out),"candidates. Open review.html and delete weak entries from candidates.json.")
