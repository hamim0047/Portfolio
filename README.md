# Hamim Portfolio — React + Vite + GSAP + Canvas

An editable, responsive React conversion of your portfolio with a terminal-style welcome screen, an Enter Portfolio transition, persistent dark/light mode, icon-only technology background, and larger hero portrait and typography. All seven sections, eight GitHub projects, contact details, and achievements are retained.

## Run locally

Requires **Node.js 20.19+ or Node.js 22.12+** (Vite 8 compatible).

```bash
npm install
npm run dev
```

Open the localhost URL printed by Vite.

To make a deployable production build:

```bash
npm run build
npm run preview
```

`dist/` is the deployable static site output after building.

## Personal assets you need to add

- Put **your real portrait** in `public/image.jpg`. A built-in placeholder `H` image displays until you add it.
- Put **your resume** in `public/hamim_resume.pdf`. This file wasn't in the original upload; resume links will not download correctly until it is added.

## Welcome screen and theme

- The terminal-style landing screen appears first. Click **ENTER PORTFOLIO** or press Enter to open the portfolio.
- Use the sun/moon control to switch between dark and light themes; the selection is saved in local storage.
- The animated background uses binary rain and floating technology logo glyphs only (no floating technology-name labels).
- The hero portrait and headline are slightly larger on desktop, while font sizes remain capped on ultrawide screens.

## Editing

- `src/data/portfolio.json` — all project descriptions, GitHub links, skill groups, jobs, and achievements.
- `src/App.jsx` — React layout, header, hero and contact form.
- `src/styles.css` — colors, responsiveness and font-size limits.
- `src/components/TechBackground.jsx` — lightweight Canvas animation.
- `public/projects/*.webp` — eight compressed **AI concept illustrations**, not actual product screenshots. Replace with authentic screenshots whenever you have them.

### Adjust animation

In `TechBackground.jsx`, edit:

- `targetFrame = 1000 / 30` (30 FPS cap)
- `resolution = ... * .72` (lower means faster but softer)
- `binaryCount`, `markCount`, `wordCount` (animation density)

The animation avoids `shadowBlur`, pre-renders text sprites, pauses in hidden tabs, uses no React per-frame state updates, and disables itself when visitors request reduced motion.

## Contact form

The form uses the original `mailto:` behavior. Submitting opens the visitor's email application; **it does not send directly from the webpage**. To receive messages without requiring an email client, connect a form backend later.

## Hosting

Deploy on Vercel, Netlify, Cloudflare Pages or GitHub Pages. For project subpaths (e.g. `username.github.io/repo/`), set the Vite `base` option and update absolute `/projects/...` image URLs as needed. Deploying at the domain root works out of the box.

## Notes

Google Fonts is optional; system fallbacks are provided. Actual performance depends on the visitor's device, browser, and other running software.
