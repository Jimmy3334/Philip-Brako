# Philip Brako: Portfolio (React)

Editorial, technical-manual style portfolio for **Philip Obuobi Brako**,
BSc IT student (Level 200) at Ghana Communication Technology University, Accra.

Built with **Vite + React + Framer Motion + Lucide**. No UI-kit template:k
the Spotlight, Magnetic, and Blur-reveal interactions are hand-built
following Aceternity UI / React Bits patterns.

## Design concept

"Repair log / technical drawing sheet": warm paper (`#F1EEE3`) and ink
(`#141412`) sections, vermilion accent (`#FF4B0A`), visible column
hairlines, mono section indexes (`01: Profile`), and mixed display type:
Inter Tight (grotesk) + Instrument Serif italic + JetBrains Mono labels.
Coursework is presented Behance-style (grayscale → color on hover);
troubleshooting is an interactive PowerShell-style terminal.

## Run locally

```powershell
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build & preview production

```powershell
npm run build
npm run preview
```

`vite.config.js` uses `base: './'`, so the `dist/` output works on
GitHub Pages project paths.

## Deploy to GitHub Pages

1. Create a repo, e.g. `portfolio`.
2. Push this folder:

```powershell
git init
git add .
git commit -m "Portfolio v2: React editorial rebuild"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

3. GitHub repo → **Settings → Pages** → Source: **GitHub Actions**.
   The workflow in `.github/workflows/deploy.yml` builds and publishes
   `dist/` automatically on every push to `main`. (Alternative:
   Netlify/Vercel drag-and-drop of `dist/`.)

4. Live URL: `https://<username>.github.io/<repo>/`

## Edit content

All text lives in `src/data/content.js` (profile, coursework,
troubleshooting scenarios, principles): update it there, no JSX edits needed.

## Project structure

```text
index.html              Vite entry + fonts
src/
  main.jsx              React root
  App.jsx               Page sections (Hero, Profile, Skills, Work, Contact)
  index.css             Design tokens + all styles
  data/content.js       All editable content
  components/
    Nav.jsx             Masthead + live Accra clock + mobile menu
    Terminal.jsx        Interactive troubleshooting terminal
    ui.jsx              Magnetic, BlurReveal, Reveal, SectionHead, SpotlightCard
```
