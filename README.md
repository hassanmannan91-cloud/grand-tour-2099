# GRAND TOUR 2099 — Launch Website (GitHub Pages Ready)

A zero-build-step static marketing website for **Grand Tour 2099**. Everything uses relative paths (`assets/...`) so it works immediately on GitHub Pages (project site or custom domain).

## 1. Plug in Your Live Links (30 seconds)
Open [`app.js`](app.js) and fill in the 4 URLs at the top inside `SITE_CONFIG`:

```js
const SITE_CONFIG = {
  launchBadge: 'AVAILABLE ON ITCH.IO  •  MAC & WINDOWS  •  UNDER 100 MB',
  trailerYoutubeId: '-wOgTOdcp4Q',
  itchStoreUrl: 'https://hashbrownstudiosonline.itch.io/grand-tour-2099',
  githubRepoUrl: 'https://github.com/YOUR_USERNAME/grand-tour-2099',
  macDemoUrl: '', // optional direct GitHub Release .dmg URL (defaults to itch.io if blank)
  winDemoUrl: '', // optional direct GitHub Release .zip URL (defaults to itch.io if blank)
};
```

## 2. Publish to GitHub Pages
1. Copy the contents of this `Website/` folder into the root of your repo (or into a `/docs` folder on `main`).
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Pick `main` and `/` (root) or `/docs`, then click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/` in ~60 seconds.

## 3. Preview Locally
```bash
python3 -m http.server 8099
```
Then open `http://localhost:8099`.
