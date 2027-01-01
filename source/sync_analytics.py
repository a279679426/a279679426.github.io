"""Install the production-only Cloudflare beacon and refresh channel entry pages."""
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parents[1]
origin = 'https://a279679426.github.io'
channels = ('github', 'wechat', 'douyin', 'xhs', 'zhihu', 'x')
aliases = {root / f'from-{name}.html' for name in channels}
check = '--check' in sys.argv
# Cloudflare's public site identifier is intended for the browser.
snippet = """<!-- Cloudflare Web Analytics -->
<script>
if (location.origin === 'https://a279679426.github.io' && !document.querySelector('script[data-cf-beacon]')) {
  const beacon = document.createElement('script')
  beacon.type = 'module'
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  beacon.setAttribute('data-cf-beacon', '{"token":"badb5194522841ca83597f2e2555bed6","spa":false}')
  document.body.append(beacon)
}
</script>
<!-- End Cloudflare Web Analytics -->
"""
marker = re.compile(r'<!-- Cloudflare Web Analytics -->.*?<!-- End Cloudflare Web Analytics -->\n?', re.S)

def sync(path, text):
    if path.exists() and path.read_text() == text:
        return
    if check:
        raise SystemExit(f'Run python3 source/sync_analytics.py to update {path.name}')
    path.write_text(text)

pages = set(root.glob('*.html')) | set((root / 'en').glob('*.html'))
for file in sorted(pages - aliases):
    html = marker.sub('', file.read_text())
    if html.count('</body>') != 1 or 'cloudflareinsights.com/beacon' in html:
        raise SystemExit(f'Check body or duplicate analytics tags in {file.name}')
    sync(file, html.replace('</body>', snippet + '</body>'))

# Distinct landing paths survive browsers that suppress referrers. No redirect,
# no extra pageview, and no channel data stored in cookies or browser storage.
home = (root / 'index.html').read_text()
assert f'rel="canonical" href="{origin}/"' in home
entry = home.replace('</head>', '<meta name="robots" content="noindex,follow">\n</head>')
for alias in sorted(aliases):
    sync(alias, entry)
print(len(pages | aliases), 'HTML files including', len(aliases), 'channel paths')
