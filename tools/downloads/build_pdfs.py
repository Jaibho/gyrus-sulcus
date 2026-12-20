#!/usr/bin/env python3
"""Build the branded PDFs (one Hindi, one English per topic) in public/downloads from src/data/downloads/*.json.

Usage: python3 tools/downloads/build_pdfs.py [id ...]     (no id = all)
Needs Google Chrome. Content rules: see CLAUDE.md section 0 (verify before you post).
"""
import base64, html, json, pathlib, re, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
DATA, OUT = ROOT / 'src/data/downloads', ROOT / 'public/downloads'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
LOGO = 'data:image/jpeg;base64,' + base64.b64encode((ROOT / 'public/logo.jpg').read_bytes()).decode()

CSS = """
@page { size: A4; margin: 19mm 13mm 16mm;
  @top-left { content: ''; width: 11mm; background: url(LOGO) left center / 10mm 10mm no-repeat; }
  @top-center { content: 'GYRUS SULCUS  |  TITLE'; font: 600 8.5pt 'Noto Sans Devanagari', Arial; color: #0033CC; text-align: left; width: 120mm; }
  @top-right { content: 'gyrussulcus.com'; font: 600 8.5pt Arial; color: #0033CC; }
  @bottom-left { content: 'Dharmendra Sir  |  YouTube: @gyrussulcus1908'; font: 8pt Arial; color: #555; }
  @bottom-right { content: counter(page) ' / ' counter(pages); font: 8pt Arial; color: #555; } }
@page :first { margin-top: 11mm; @top-left { background: none; content: ''; } @top-center { content: ''; } @top-right { content: ''; } }
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font: 9.6pt/1.42 'Noto Sans Devanagari', Arial, sans-serif; color: #16181d; }
header { display: flex; gap: 7mm; align-items: center; background: #0033CC; color: #fff; padding: 6mm 7mm; border-radius: 3mm; }
header img { width: 30mm; height: 30mm; border-radius: 2.5mm; flex: none; }
h1 { font-size: 19pt; line-height: 1.25; margin: 0; } header small { font-size: 9pt; }
.sum { margin: 5mm 0 2mm; }
h2 { font-size: 12.5pt; color: #0033CC; margin: 6mm 0 2mm; break-after: avoid; }
table { width: 100%; border-collapse: collapse; } thead { display: table-header-group; } tr { break-inside: avoid; }
th { background: #0033CC; color: #fff; text-align: left; padding: 1.6mm 2mm; font-size: 9pt; }
td { padding: 1.3mm 2mm; border-bottom: .25mm solid #d5daea; vertical-align: top; } tbody tr:nth-child(even) { background: #f3f6ff; }
td:first-child, th:first-child { width: 9mm; color: #4a5060; } th:first-child { color: #fff; }
.tips { margin-top: 7mm; border: .4mm solid #0033CC; border-radius: 2mm; padding: 3mm 5mm; } .tips h2 { margin-top: 1mm; } .tips li { margin-bottom: 1.5mm; break-inside: avoid; }
.src { margin-top: 5mm; font-size: 8pt; color: #4a5060; break-inside: avoid; }
.wm { position: fixed; top: 45%; left: 0; right: 0; text-align: center; font: 800 60pt Arial; color: #0033CC; opacity: .045; transform: rotate(-32deg); }
"""

esc = lambda s: html.escape(str(s))

LABELS = {
    'hi': {'tips': 'परीक्षा के लिए ध्यान दें', 'src': 'और पढ़ें', 'as_of': 'जानकारी की तिथि'},
    'en': {'tips': 'Exam points', 'src': 'Further reading', 'as_of': 'Information as of'},
}

MONTHS = dict(zip('January February March April May June July August September October November December'.split(),
                  'जनवरी फ़रवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर'.split()))

def as_of(d, lang):
    v = d['as_of']
    if lang == 'hi':
        for en, hi in MONTHS.items(): v = v.replace(en, hi)
    return v

def render(d, lang):
    L = LABELS[lang]
    cell = lambda c: esc(c if isinstance(c, str) else c[lang])
    title = d[f'title_{lang}']
    out = [f"<header><img src='{LOGO}'><div><h1>{esc(title)}</h1>"
           f"<small>UPSC | RAS | State PCS &nbsp;•&nbsp; {L['as_of']}: {esc(as_of(d, lang))} &nbsp;•&nbsp; gyrussulcus.com</small></div></header>",
           "<div class='wm'>GYRUS SULCUS</div>",
           f"<p class='sum'>{esc(d[f'summary_{lang}'])}</p>"]
    for s in d['sections']:
        out.append(f"<h2>{esc(s[f'heading_{lang}'])}</h2><table><thead><tr><th>#</th>"
                   + ''.join(f'<th>{cell(c)}</th>' for c in s['columns']) + '</tr></thead><tbody>')
        for n, r in enumerate(s['rows'], 1):
            assert len(r) == len(s['columns']), (d['id'], s['heading_en'], r)
            out.append(f'<tr><td>{n}</td>' + ''.join(f'<td>{cell(c)}</td>' for c in r) + '</tr>')
        out.append('</tbody></table>')
    if d.get('tips'):
        out.append(f"<div class='tips'><h2>{L['tips']}</h2><ul>" + ''.join(f"<li>{cell(t)}</li>" for t in d['tips']) + '</ul></div>')
    if d.get('sources'):
        out.append(f"<p class='src'>{L['src']}: {esc('; '.join(d['sources']))}</p>")
    css = CSS.replace('LOGO', LOGO).replace('TITLE', title.replace("'", '’'))
    return f"<!doctype html><html lang='{lang}'><meta charset='utf-8'><title>{esc(title)} | GYRUS SULCUS</title><style>{css}</style><body>{''.join(out)}</body></html>"

def main(ids):
    OUT.mkdir(parents=True, exist_ok=True)
    meta_path = DATA / '_files.json'   # size and page count shown on the website
    meta = json.loads(meta_path.read_text()) if meta_path.exists() else {}
    for f in sorted(DATA.glob('*.json')):
        if f.name.startswith('_') or (ids and f.stem not in ids): continue
        d = json.loads(f.read_text()); assert d['id'] == f.stem, f
        meta[f.stem] = {}
        for lang in ('hi', 'en'):
            pdf = OUT / f'gyrus-sulcus-{f.stem}-{lang}.pdf'
            with tempfile.TemporaryDirectory() as t:
                h = pathlib.Path(t) / 'p.html'; h.write_text(render(d, lang))
                subprocess.run([CHROME, '--headless', '--disable-gpu', '--no-pdf-header-footer', f'--user-data-dir={t}/c',
                                f'--print-to-pdf={pdf}', h.as_uri()], check=True, capture_output=True, timeout=120)
            pages = len(re.findall(rb'/Type\s*/Page\b(?!s)', pdf.read_bytes()))
            meta[f.stem][lang] = {'bytes': pdf.stat().st_size, 'pages': pages}
            print(f.stem, lang, pages, 'pages', pdf.stat().st_size // 1024, 'KB')
    meta_path.write_text(json.dumps(meta, indent=1, sort_keys=True))

main(sys.argv[1:])
