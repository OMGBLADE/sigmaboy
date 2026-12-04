# The Verdict: a birthday site

A single-page, scroll-driven birthday surprise built with Next.js (App Router), GSAP and ScrollTrigger.

```bash
npm install
npm run dev      # http://localhost:3000
```

## Checklist

**1. Photos**
- Photos live in `public/photos/` under their original filenames. They are already there, with phone rotation fixed and large files resized.
- The hero photo is `21.jpg` (the courthouse portrait). Change it in `HERO_PHOTO` in `lib/content.js`.
- The gallery order, captions, and `width`/`height` are in `EXHIBITS` in `lib/content.js`. Exhibit letters (A, B, C…) are assigned automatically. To add a photo, drop it into the folder and add one line with its real pixel size.

**2. Placeholders**
- Open `lib/content.js` and replace `FRIEND = "[Friend's Name]"` and `FROM = "[Your Name]"`. They update everywhere, including the page title.
- All copy (bio, traits, closing wish, verdict line) is in the same file.

**3. Tuning motion**
- Pin length: `PIN_LENGTH` in `lib/motion.js` (percent of viewport height, desktop and mobile).
- Scrub smoothness: `SCRUB` in `lib/motion.js` (0.6 is snappier, 1 is softer).
- Durations, easings, and staggers: `DUR`, `EASE`, `STAGGER` in `lib/motion.js`. If you change easings, also update the CSS mirrors (`--ease-*` in `app/globals.css`).
- How far the beam tilts per argument: `ANGLES` in `components/Bio.jsx`.
- If mobile shows address-bar jitter during the pin, add `ScrollTrigger.normalizeScroll(true)` in `lib/gsap.js`, inside the `if (typeof window ...)` block.

**4. Deploy to Vercel**
1. Push this folder to a GitHub repo.
2. Go to vercel.com, choose New Project, import the repo, keep the defaults (Next.js is detected), and click Deploy.
3. Or, from this folder, run `npx vercel` and then `npx vercel --prod`.

The site has `noindex` set, so it won't show up in search results. Only people with the link can find it.
