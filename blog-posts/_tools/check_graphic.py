#!/usr/bin/env python3
"""Find broken infographics: text on text, text cut by a shape edge, text off canvas.

  python3 lint_graphics.py <infographic.svg> [...]     one line per problem file
Renders each SVG in headless Chrome and measures the real boxes.
"""
import glob, html, json, os, re, shutil, subprocess, sys, tempfile

def find_chrome():
    paths = [os.environ.get("CHROME"), "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"]
    paths += [shutil.which(n) for n in ("chromium", "chromium-browser", "google-chrome", "chrome")]
    for pattern in ("~/.cache/ms-playwright/chromium-*/chrome-linux*/chrome", "/opt/pw-browsers/chromium-*/chrome-linux*/chrome"):
        paths += glob.glob(os.path.expanduser(pattern))
    found = next((p for p in paths if p and os.path.exists(p)), None)
    if not found:
        print("NO BROWSER: graphic cannot be checked")
        sys.exit(2)
    return found
# Measured with a wide fallback font too: Substack and Linux renderers do not have the Mac font.
JS = r"""
const out=[], svg=document.querySelector('svg');
const vb=svg.viewBox.baseVal, root=svg.getBoundingClientRect();
const k=(vb&&vb.width)?root.width/vb.width:1;
const box=e=>{const r=e.getBoundingClientRect();return{x:(r.left-root.left)/k,y:(r.top-root.top)/k,w:r.width/k,h:r.height/k}};
const texts=[...svg.querySelectorAll('text')].filter(t=>t.textContent.trim()).map(t=>{
  const b=box(t); const trimmed={x:b.x,y:b.y+b.h*0.18,w:b.w,h:b.h*0.64}; return{s:t.textContent.trim().slice(0,24),b:trimmed}});
const hit=(a,b)=>({x:Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x), y:Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)});
for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){const o=hit(texts[i].b,texts[j].b); if(o.x>3&&o.y>2)out.push('text on text: '+texts[i].s+' / '+texts[j].s)}
const rects=[...svg.querySelectorAll('rect')].map(box).filter(r=>r.w>40&&r.h>8);
for(const t of texts){for(const r of rects){const o=hit(t.b,r); if(o.x<=3||o.y<=2)continue;
  const inX=t.b.x>=r.x-3&&t.b.x+t.b.w<=r.x+r.w+3, inY=t.b.y>=r.y-2&&t.b.y+t.b.h<=r.y+r.h+2;
  if(!(inX&&inY)){out.push('cut by box edge: '+t.s);break}}}
const W=vb&&vb.width?vb.width:root.width/k, H=vb&&vb.height?vb.height:root.height/k;
for(const t of texts){if(t.b.x<-1||t.b.y<-1||t.b.x+t.b.w>W+1||t.b.y+t.b.h>H+1)out.push('off canvas: '+t.s)}
document.getElementById('r').textContent=JSON.stringify([...new Set(out)]);
"""


def lint(path):
    svg = re.sub(r"<\?xml[^>]*\?>|<!DOCTYPE[^>]*>", "", open(path, encoding="utf-8").read())
    found = []
    for font in ("", "svg text{font-family:Verdana,'DejaVu Sans' !important}"):
        page = (f"<!doctype html><meta charset=utf-8><style>body{{margin:0}}{font}</style>{svg}"
                f"<pre id=r></pre><script>{JS}</script>")
        with tempfile.TemporaryDirectory() as tmp:
            f = os.path.join(tmp, "p.html")
            open(f, "w", encoding="utf-8").write(page)
            dom = subprocess.run([find_chrome(), "--headless=new", "--disable-gpu", "--no-sandbox",
                                  f"--user-data-dir={tmp}/u", "--window-size=1400,1400",
                                  "--virtual-time-budget=1500", "--dump-dom", "file://" + f],
                                 capture_output=True, timeout=60).stdout.decode("utf-8", "ignore")
        m = re.search(r'<pre id="r">(.*?)</pre>', dom, re.S)
        if not m or not m.group(1):
            return ["checker could not read this file"]
        found += [("wide font, " if font else "") + x for x in json.loads(html.unescape(m.group(1)))]
    return found


if __name__ == "__main__":
    bad = 0
    for p in sys.argv[1:]:
        problems = lint(p)
        if problems:
            bad += 1
            mac = [x for x in problems if not x.startswith("wide font")]
            print(f"{os.path.basename(os.path.dirname(p))}: {len(mac)} mac, {len(problems) - len(mac)} wide | "
                  + "; ".join((mac or problems)[:3])[:170])
    print(f"{bad} of {len(sys.argv) - 1} have problems")
    sys.exit(1 if bad else 0)
