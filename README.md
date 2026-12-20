# WholeLottaSites

Static marketing site for wholelottasites.co.uk (TanStack Start + Tailwind, exported from Lovable and made host-independent).

- `npm install && npm run build` → fully static site in `dist/client/` (all routes prerendered to HTML).
- `npm test` runs the form, website-checker and IndexNow checks.
- Deploys to GitHub Pages via `.github/workflows/deploy.yml` (Settings → Pages → Source: GitHub Actions).
- Form endpoint and Stripe link: `src/config.ts`.
- When moving the domain: add `public/CNAME` containing `wholelottasites.co.uk`.

## Discovery files

The build writes `llms.txt`, `llms-full.txt` and `rss.xml` into `dist/client/`. Prices in those files must match `/pricing/`.

## IndexNow

The public key file is `public/a8f3c91e2b7d4e6a9c1f0d5b8e3a7c24.txt`. The key is not a secret: Bing and other IndexNow engines fetch `https://wholelottasites.co.uk/a8f3c91e2b7d4e6a9c1f0d5b8e3a7c24.txt` to confirm the host.

- After a deploy, `.github/workflows/deploy.yml` pings IndexNow with the sitemap URLs.
- To ping by hand: `npm run indexnow`
- One URL: `npm run indexnow -- https://wholelottasites.co.uk/pricing/`
- A removed URL: `npm run indexnow -- --removed https://wholelottasites.co.uk/old-page/`
