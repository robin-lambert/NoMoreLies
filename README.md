# No More Lies

Website of **No More Lies**, a Rage Against the Machine tribute band. French by default, English via the FR/EN switch (or `?lang=en`).

Static site with no build step: open `index.html`, or serve the folder (`python3 -m http.server`) and open http://localhost:8000.

## Edit

- **Booking email**: in the booking section of `index.html` and in `CONFIG` at the top of `js/main.js`. Social links (Instagram, Facebook, YouTube) go in `CONFIG` too: empty ones stay hidden.
- **Texts (FR and EN)**: the `I18N` dictionary in `js/main.js`. The French text in `index.html` is only the fallback shown before the script runs.
- **Setlist**: the `<ol class="songs">` list in `index.html`.
- **Photos**: `assets/img/` (`*-l.jpg` 2048 px, `*-m.jpg` 1280 px). Live photos from NeoMetal Fest by Lilian Masson (credited in the footer; the photographer's link goes in `CONFIG.photographer.url` in `js/main.js`).
- **Logo**: `assets/img/ratm-logo.png`, the Rage Against the Machine wordmark from Wikimedia Commons (public domain, but a registered trademark), recolored white.
- **Fonts**: Anton and Big Shoulders Stencil Display (SIL Open Font License), self-hosted in `assets/fonts/`.

## Publish with GitHub Pages

Repository Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
