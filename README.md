# Tejas J: Portfolio

Static site: no build step.

```
tejas-portfolio/
├── index.html   # all content, with placeholders marked in comments
├── style.css    # colors/fonts in :root tokens at the top
├── script.js    # menu, typing tagline, reveals, nav highlight, form
└── assets/
    ├── profile.svg           # placeholder: add profile.jpg and update the two <img src> in index.html
```

## Replace before publishing
1. **Photo:** add `assets/profile.jpg` and change `profile.svg` to `profile.jpg` (hero + About).
2. **Resume:** not linked (the content has no resume button). To add one, put a PDF in `assets/` and add a nav link.
3. **Links/contact:** email, phone, GitHub and LinkedIn are in the Contact section of `index.html`.
4. **Projects:** edit the five project cards in `index.html`.
6. **SEO:** update `<title>`, description and add `og:url` after deploying.

## Deploy
- **GitHub Pages:** push to a repo, Settings > Pages > deploy from `main` / root.
- **Netlify:** drag the folder onto app.netlify.com/drop.
- **Vercel:** `vercel` in this folder (framework: Other).
