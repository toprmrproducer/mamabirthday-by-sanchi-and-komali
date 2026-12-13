# mamabirthday - "माँ के लिए" birthday card site

Static site, no build tools. Serve the folder (`python3 -m http.server 8792`).

- `index.html`, `style.css`, `app.js`: the built site. Do not hand-edit; edit `_src/` and run `python3 _src/build_v3.py` (it reads sources from its own folder and writes here).
- `_src/cute_index.tpl.html` page template, `_src/keep_built.html` the preserved folk painting + real photo scenes (s4, s5), `_src/cute_app.js` scroll engine, `_src/extras.js` gate, lightbox, album, sticker library, belts, voice notes, `_src/premium_style.css` theme.
- `sprites/` cartoon stickers (webp, from ChatGPT; never generate images here), `lib.json` sticker index `[id, category, ratio]` built by `_src/mklib.py`, `img/` real photos, `vid/` videos, `folk/` paintings, `songs/` 3 music tracks + 2 voice notes.
- Sanchi's message text in `app.js` MSG is verbatim. Do not edit it.
- Testing: mute all audio first (see Rule Bank: mute-audio-while-testing-in-browser). The cover (#gate) must be tapped before the page scrolls.
- Live on GitHub Pages: https://toprmrproducer.github.io/mamabirthday-by-sanchi-and-komali/ (push to main to update). The repo is public, so never add anything private.
- Two versions: `/` is the velvet wedding-card look (`_src/velvet.css`), `/plain/` is the plain ivory look (`style-plain.css` from `_src/plain_extra.css`). Same page and script; the build writes both.
