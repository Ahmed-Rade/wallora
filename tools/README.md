# Adding photos
Batch: `python tools/fetch_candidates.py` (the 15 in EVIDENCE.md). After adding, bump the cache in sw.js and run build.sh.

`pip install Pillow`, then `python tools/curate.py search "nebula"`. Open the page, check the licence, download the original, then `python tools/curate.py add file.jpg ... --verified` (`add -h` lists fields).

- NASA: not every item is public domain. Skip third-party copyright, identifiable people and logos; follow NASA media guidelines.
- Wikimedia Commons / Openverse: check the licence on the file's own page. CC BY needs author and licence link.
- Unsplash and Pexels are excluded: their terms restrict wallpaper apps.
- After adding, bump the cache name in sw.js.
- Other sources in candidates.json: WordPress Photo Directory and StockSnap (CC0), ESO, ESA/Webb, ESA/Hubble (CC BY 4.0, show the credit exactly as written). Open review-new50.html to judge the 50 added in v3.3.

## AI images (tools/ai-prompts.md)
`python tools/curate.py add file.png --id ai-001 --category nature --title "Misty valley" --source "ChatGPT" --photographer "AI-generated" --profile https://ahmed-rade.github.io/wallora/ --license AI-generated --license-url https://openai.com/policies/row-terms-of-use/ --page https://ahmed-rade.github.io/wallora/ --verified`
For Gemini, change --source and --license-url.
