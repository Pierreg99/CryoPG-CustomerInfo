"""Static integrity checks; no network or third-party packages."""
from pathlib import Path
import re
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
root=Path(__file__).resolve().parents[1]
issues=[]
for p in root.glob("assets/**/*.svg"):
    try: ET.parse(p)
    except ET.ParseError as e: issues.append(f"{p}: {e}")
for p in root.rglob("*.md"):
    for match in re.finditer(r'\]\(([^ )]+)\)|(?:src|href)="([^"]+)"',p.read_text()):
        link=match.group(1) or match.group(2)
        if ":" in link or link.startswith("#"): continue
        if not (p.parent/link.split("#")[0]).exists(): issues.append(f"{p}: {link}")
class Check(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids=set(); self.refs=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if "id" in a:
            if a["id"] in self.ids: issues.append("duplicate id "+a["id"])
            self.ids.add(a["id"])
        for k in ("href","src","for"):
            if k in a: self.refs.append((k,a[k]))
for page in root.glob("*.html"):
    c=Check(); c.feed(page.read_text())
    for k,v in c.refs:
        if k=="for" or v.startswith("#"):
            if v.lstrip("#") not in c.ids: issues.append(f"{page}: missing id "+v)
        elif ":" not in v and not (root/v.split("#")[0]).exists(): issues.append(f"{page}: missing asset "+v)
if {p.name for p in (root/"docs/de").glob("*.md")} != {p.name for p in (root/"docs/en").glob("*.md")}:
    issues.append("language file parity")
phases=re.findall(r"^\| (\d{3}) \|",(root/"ROADMAP.md").read_text(),re.M)
if phases != [f"{i:03d}" for i in range(1,101)]: issues.append("phase count/order")
if {p.name for p in (root/"templates/de").glob("*.md")} != {p.name for p in (root/"templates/en").glob("*.md")}:
    issues.append("template language parity")
if len(list((root/"assets/projects").glob("*.svg"))) != 12: issues.append("project illustration count")
for name,start,end in [("ROADMAP-V4.md",101,120),("ROADMAP-V5.md",121,200)]:
    phases=re.findall(r"^\| (\d{3}) \|",(root/name).read_text(),re.M)
    if phases != [f"{i:03d}" for i in range(start,end+1)]: issues.append(name+" phase count/order")
if issues: raise SystemExit("\n".join(issues))
print("PASS: SVG XML, local links, HTML references, language file parity, 200 phases")
