# Mouli Prasad Jogi — Portfolio

A personal portfolio site built around an AI/ML identity — a canvas "token field"
background (floating LLM-themed tokens that connect and react to your cursor),
a decode/scramble role title, scroll-reveal sections, and tilt-on-hover project cards.

Built with **React 18 + Vite + Framer Motion**. No backend — fully static.

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`.

## Deploy to Vercel

**Option A — GitHub import (recommended)**
1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects Vite — no config needed. Click Deploy.

**Option B — Vercel CLI**
```bash
npm install -g vercel
vercel
```
Follow the prompts (first time it asks project name, just accept defaults).

## Editing content

All resume content (skills, experience, projects, certifications) lives in
one place: `src/data/content.js`. Update text there — no need to touch any
component file unless you're changing layout.

To swap the downloadable resume file, replace
`public/Mouli_Prasad_Jogi_Resume.docx` with a new file of the same name,
or update the path in `src/data/content.js` (`profile.links.resume`).

## Project structure

```
src/
  components/      UI building blocks (Hero, Navbar, Projects, etc.)
  data/content.js  All resume content — edit this to update the site
  index.css        Design tokens (colors, fonts, spacing) + global styles
public/
  favicon.svg      Custom favicon
  *.docx           Downloadable resume
```
