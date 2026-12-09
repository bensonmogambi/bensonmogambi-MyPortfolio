# Benson Mogambi: portfolio

React + Vite + Tailwind CSS v4, prerendered to static HTML and ready for Vercel.

## Edit the content

Everything you'd want to change is in **`src/data/content.js`**: profile, About text,
the receipt line items, skills, experience, education, the Derman POS case study and other
projects. You don't need to touch the components.

Before going live, fill in the empty fields in `contact`:

```js
email: "you@example.com",
linkedin: "https://www.linkedin.com/in/your-handle",
cv: "/benson-mogambi-cv.pdf", // drop the PDF into /public, or paste a Drive link
```

Empty fields are hidden on the site, so nothing shows as a broken link in the meantime.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build (prerenders the page into dist/index.html)
npm run preview   # serve the production build
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project**, import the repo. It detects Vite automatically
   (build command `npm run build`, output `dist`).
3. If your URL isn't `https://bensonmogambi.vercel.app`, search and replace that URL in
   `index.html`, `public/robots.txt`, `public/sitemap.xml` and `src/data/content.js`.
   Link previews on LinkedIn and WhatsApp need the absolute `og:image` URL to be correct.
4. Check the preview with LinkedIn's Post Inspector: https://www.linkedin.com/post-inspector/

## Images

`npm run images` regenerates `public/benson.webp`, `public/og-image.png` (the 1200×630
social preview) and `public/apple-touch-icon.png` from `assets-src/benson.jpg`. Change the
photo or the text in `scripts/build-images.mjs`, then run it again.

## Notes

- Dark theme by default; the light theme follows the visitor's system setting. Mint
  `#b8f5d0` is too pale for text on white, so the light theme uses a deep mint (`#0a6b3c`)
  for links and keeps pale mint for fills. Tokens are at the top of `src/index.css`.
- Motion (cursor spotlight, card lift, reveals, the receipt print) is all switched off for
  visitors with `prefers-reduced-motion`; the receipt then shows fully printed.
- Fonts are Space Grotesk and Inter from Google Fonts, self-hosted through Fontsource so
  there's no third-party request.
