# Benson Mogambi: Portfolio

Personal site built with React, Vite and Tailwind CSS v4. It's prerendered to static HTML and deploys to Cloudflare Pages.

## Quick start

```bash
npm install
npm run dev       # dev server
npm run build     # prerendered build → dist/
npm run preview   # serve the build
```

## Editing content

All content is in **`src/data/content.js`**: profile, about, receipt items, skills, experience, education and projects. You never need to edit the components.

Fill in `contact` before launch. Empty fields are hidden, so nothing shows as a broken link.

```js
email: "you@example.com",
linkedin: "https://www.linkedin.com/in/your-handle",
cv: "/benson-mogambi-cv.pdf", // put the PDF in /public, or paste a link
```

## Deploy

1. In the Cloudflare dashboard, go to Workers & Pages > Create > Pages > Connect to Git and pick this repo. Name the project `bensonmogambi` so the site is served at `https://bensonmogambi.pages.dev`.
   - Framework preset: None
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22`
   Every push to `main` then redeploys automatically. Security and cache headers come from `public/_headers`.
2. If the site ends up at a different URL, replace `https://bensonmogambi.pages.dev` in `index.html`, `public/robots.txt`, `public/sitemap.xml` and `src/data/content.js`. Social previews need this absolute URL to be correct.
3. Check the preview card with [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

## Images

`npm run images` rebuilds the photo, the social preview image (1200×630) and the Apple touch icon from `assets-src/benson.jpg`. To change the generated text, edit `scripts/build-images.mjs`.

## Design notes

- The site is dark by default. The light theme follows the visitor's system setting. Colour tokens are in `src/index.css`.
- In the light theme, accent text uses a deep mint (`#0a6b3c`) for contrast, and the pale mint (`#b8f5d0`) is kept for fills.
- All motion turns off when the visitor has `prefers-reduced-motion` set. The receipt then shows fully printed.
- The fonts are self-hosted with Fontsource (Space Grotesk and Inter), so the site makes no third-party font requests.
