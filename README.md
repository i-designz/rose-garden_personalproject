# ENGLISH ROSE GARDEN — Campaign Landing Page

Static site: **HTML + CSS + vanilla JavaScript only**. No build, no npm, no backend.

```
rose-garden/
├── index.html
├── css/style.css
├── js/main.js
├── assets/{images,logos,illustrations,icons}
└── README.md
```

## Run locally
Double-click `index.html` (or open it in any browser).

## Deploy
**GitHub Pages:** push the folder → Settings → Pages → Deploy from branch → `main` / root.
**Netlify:** drag the `rose-garden` folder onto https://app.netlify.com/drop (or connect the repo; build command empty, publish directory `/`).

## Notes
- Fonts (Italiana, Zen Old Mincho, Zen Antique) load from Google Fonts, so an internet connection is needed for them.
- All buttons (purchase / official site / SNS) are intentionally non-navigating; they show a small "demo" notice.
- The layout is designed on the 402px mobile artboard and scales with the CSS variable `--u` (up to 900px wide on desktop).
- Animations respect `prefers-reduced-motion`; with JavaScript disabled the loader is skipped and all content is visible.
