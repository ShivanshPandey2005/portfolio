# portfolio

Single-page personal portfolio for Shivansh Pandey. Static HTML, CSS and a little JavaScript. No build step, no framework, no backend.

## Files

```
index.html        markup and all copy
styles.css        design system, layout, motion
script.js         nav state, scroll progress, reveal animations, typing line
SpaceGrotesk.woff2, Inter.woff2, JetBrainsMono.woff2   self-hosted fonts (latin)
portrait.jpg      hero portrait
nexus.png, parallel.png, fermor.png   project screenshots
```

Everything is local. The page makes no external requests.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Deploy

GitHub Pages, deployed from the `main` branch root. No `.nojekyll` needed: no files start with an underscore.
