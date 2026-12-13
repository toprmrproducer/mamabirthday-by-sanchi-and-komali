# ## read 2026-12-13 claude: builds ~/Code/mamabirthday from the scratchpad sources. Template + preserved folk/photo scenes (taken from the current built index) + premium css + base script with extras spliced in before the music block.
import os, re, sys
P = os.path.dirname(os.path.abspath(__file__))
D = os.path.expanduser("~/Code/mamabirthday")
t = open(P + "/cute_index.tpl.html").read()
cur = open(D + "/index.html").read()
if "{{KEEP}}" in t:
    a = cur.index('<section class="scene" id="s4"')
    b = cur.index("</section>", cur.index('id="s5"')) + len("</section>")
    open(P + "/keep_built.html", "w").write(cur[a:b])
t = t.replace("{{KEEP}}", open(P + "/keep_built.html").read())
t = t.replace('<link rel="stylesheet" href="fonts/fonts.css">',
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400;1,9..144,500&family=Mukta:wght@400;500;600;700&family=Rozha+One&display=swap">')
t = t.replace('content="#ffe3d8"', 'content="#3a0910"')
t = t.replace('<div class="g2">आवाज़ चालू रखना 🎵</div>', '<div class="g2">आवाज़ चालू रखिए</div>')
t = t.replace('<span>खोलने के लिए टैप करो ♥</span>', '<span>खोलने के लिए टैप करें</span>')
t = t.replace('<div class="a">माँ के लिए</div>', '<div class="a">माँ के लिए · WITH LOVE</div>')
j = open(P + "/cute_app.js").read()
mark = "/* music: scroll-driven crossfade, starts muted */"
assert mark in j and "var gate" not in j
j = j.replace(mark, open(P + "/extras.js").read() + "\n" + mark)
j = j.replace("var tgt = (mEnabled && i===want) ? MAXV : 0", "var tgt = (mEnabled && i===want) ? MAXV*duck : 0")
j = j.replace("['🎉','✨','♥','🎈','★']", "['♥','✦','✿','★','❀']").replace("'हैप्पी बर्थडे माँ! 🎂'", "'हैप्पी बर्थडे, माँ ♥'")
j = j.replace("var COL = ['#ff6f91','#ffa630','#ffcf4d','#ff8fab','#e63950','#ffb3c6']", "var COL = ['#d7607b','#e9a23b','#f2c96b','#e98ea3','#ad1a40','#f3c1c9']")
assert "MAXV*duck" in j
for name, s in (("index.html", t), ("app.js", j), ("style.css", open(P + "/premium_style.css").read() + open(P + "/velvet.css").read())):
    assert "—" not in s, name
    open(D + "/" + name, "w").write(s)
need = set(re.findall(r'(?:src|poster|href|data-src)="([^"#]+)"', t))
miss = [n for n in need if not n.startswith("http") and not os.path.exists(D + "/" + n)]
print("built; missing:", miss)

# plain ivory version at /plain/ : same page and script, its own stylesheet, assets resolved from the site root
os.makedirs(D + "/plain", exist_ok=True)
open(D + "/style-plain.css", "w").write(open(P + "/premium_style.css").read() + open(P + "/plain_extra.css").read())
tp = t.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="../">').replace('href="style.css"', 'href="style-plain.css"').replace('content="#3a0910"', 'content="#fbf5ec"')
assert 'style-plain.css' in tp and '<base href="../">' in tp
open(D + "/plain/index.html", "w").write(tp)
print("plain built")
