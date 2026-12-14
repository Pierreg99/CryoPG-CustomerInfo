"""Check customer-only scope, language parity and static links."""
from pathlib import Path
from html.parser import HTMLParser
import re
import xml.etree.ElementTree as ET
root=Path(__file__).resolve().parents[1]
errors=[]
allowed={'README.md','services.md','offers.md','process.md','faq.md','contact.md','data.md'}
for lang in ('de','en'):
    if {p.name for p in (root/'docs'/lang).glob('*.md')} != allowed: errors.append('language scope '+lang)
for p in root.glob('assets/**/*.svg'):
    try: ET.parse(p)
    except ET.ParseError as exc: errors.append(str(exc))
for p in root.rglob('*.md'):
    for link in re.findall(r'\]\(([^ )]+)\)',p.read_text()):
        if ':' not in link and not link.startswith('#') and not (p.parent/link.split('#')[0]).exists(): errors.append(f'{p}: {link}')
class Check(HTMLParser):
    def __init__(self): super().__init__(); self.ids=set(); self.refs=[]; self.languages=set()
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag in ('script','form','iframe'): errors.append('forbidden element '+tag)
        if tag=='section': self.languages.add(a.get('lang'))
        if 'id' in a:
            if a['id'] in self.ids: errors.append('duplicate ID '+a['id'])
            self.ids.add(a['id'])
        self.refs.extend(a[k] for k in ('href','src') if k in a)
c=Check(); c.feed((root/'index.html').read_text())
if c.languages != {'de','en'}: errors.append('missing language section')
for ref in c.refs:
    if ref.startswith('#') and ref[1:] not in c.ids: errors.append('missing anchor '+ref)
    elif not ref.startswith('#') and ':' not in ref and not (root/ref.split('#')[0]).exists(): errors.append('missing asset '+ref)
for pattern in ('**/*.js','**/*.cjs','**/ROADMAP*.md','**/workspace.html'):
    if list(root.glob(pattern)): errors.append('out-of-scope '+pattern)
for name in ('templates','tests','assets/projects'):
    if (root/name).exists(): errors.append('out-of-scope '+name)
if errors: raise SystemExit('\n'.join(errors))
print('PASS: customer scope, DE/EN parity, SVG and static links')
