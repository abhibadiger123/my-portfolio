# Abhishek Vijay Badiger: Portfolio

React + Vite + TypeScript + Tailwind CSS 3 + Lucide. Static frontend, no backend or secrets.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview
```

## What to edit (all in `src/data/site.ts`)
- `email`, `linkedin`, `photo`: empty values show a setup state instead of a dead link.
- Project `repo` / `demo` URLs: add only real, verified URLs. "Live Demo" appears only when `demo` is set.
- Experience dates/status, school names, leadership tenure.
- Resume: put your PDF at `public/resume.pdf`. The button appears only when a real PDF is served.
- Add `public/og-image.png` and an `og:image` meta tag in `index.html` if you want link previews with an image.

## Deploy (free tier)
**Vercel:** push to GitHub, import the repo at vercel.com/new, framework "Vite", build `npm run build`, output `dist`.
**Netlify:** "Add new site" > "Import from Git", build `npm run build`, publish directory `dist`.
Single-page site, so no rewrites are needed.
