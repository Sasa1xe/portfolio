# Publish your portfolio (free)

## Option A — Fastest (2 minutes, no Git needed): Netlify Drop
1. Run `npm install` then `npm run build` (creates the `dist` folder).
   Or use the ready `portfolio-dist.zip` (unzip it to get the `dist` folder contents).
2. Open https://app.netlify.com/drop and sign up (free, GitHub login works).
3. Drag the `dist` folder onto the page. Done — you get a link like `random-name.netlify.app`.
4. Site settings → Change site name → pick e.g. `moustafa-portfolio`.

To update later: build again and drag the new `dist` onto the site's Deploys page.

## Option B — Best long term: GitHub + Vercel (auto-updates on every push)
1. Create a GitHub repo, e.g. `portfolio`, and push this folder
   (`.gitignore` already excludes `node_modules` and `dist`):
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/Sasa1xe/portfolio.git
   git push -u origin main
   ```
2. Go to https://vercel.com → Sign in with GitHub → Add New → Project → import `portfolio`.
3. Framework is auto-detected as Vite. Click Deploy. Link: `portfolio-xxxx.vercel.app`.
4. Every `git push` redeploys automatically.

(Netlify "Import from Git" works the same way.)

## Option C — GitHub Pages
Repo → Settings → Pages → Source: GitHub Actions → choose the "Vite" / static workflow.
`vite.config.js` already uses `base: "./"`, so sub-paths work.

## Custom domain (optional)
Buy a domain, then add it in Netlify/Vercel → Domains. HTTPS is automatic.
