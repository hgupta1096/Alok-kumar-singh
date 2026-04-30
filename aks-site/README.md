# Alok Kumar Singh — Official Website

Premium political leader website. Built with React 19 + Vite 7 + Tailwind CSS v4.

## Run locally
```bash
npm install
npm run dev
```

## Build for production
```bash
npm run build
```
Output goes to `dist/`.

## Deploy to Netlify

### Option A — Drag & drop the `dist/` folder (simplest)
1. Run `npm install && npm run build` locally.
2. Go to https://app.netlify.com/drop and drag the `dist/` folder onto the page.
3. Done — your site is live.

### Option B — Connect Git repo
1. Push this folder to a GitHub repo.
2. In Netlify: New site → Import from Git → select repo.
3. Settings are auto-detected from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click Deploy.

The included `netlify.toml` and `public/_redirects` handle SPA routing.
