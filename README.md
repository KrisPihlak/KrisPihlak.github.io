# Kris Pihlak's portfolio

Vue 3, TypeScript, and Vite, published to GitHub Pages whenever `main` is pushed.

```sh
npm ci
npm run dev
npm run build
npm run check:build
```

## Pages

- `/`: portfolio and featured projects.
- `/projektid/slotid/`: slot game collection, including each creator, technologies, play link, and optional source link.
- `/api/credits/approve/`: compatibility page for old Snowbonanza approval emails. It preserves the query string and navigates to the game subdomain. It does not submit a form or grant credit.

The portfolio and game collection are separate HTML build entries. Their direct links and browser refresh work on GitHub Pages without an SPA fallback. The collection's game list is in `src/data/games.ts`. Add a friend's game once its final `krismas.dev` subdomain is connected to that game's Vercel deployment. Use that subdomain as `playUrl`; hosting and Supabase remain in the friend's project.

## Domain cutover

1. Connect `snowbonanza.krismas.dev` to the existing `snowbonanza` Cloudflare Worker and verify the game there before moving the root domain. Set the game's `APP_ORIGIN` to `https://snowbonanza.krismas.dev`; preserve its D1 and email bindings. Existing accounts keep their balances; users sign in again on the new hostname.
2. Deploy this portfolio and check `/projektid/slotid/` and its images on `https://krispihlak.github.io/`.
3. In this repository's Settings → Pages, set Custom domain to `krismas.dev`. This repository uses a custom Actions workflow, so the domain is configured in Pages settings, not a build-generated CNAME file.
4. Remove the root `krismas.dev` custom domain from the game Worker and its Wrangler routes so later game deploys do not reclaim it. Keep the game subdomain.
5. In Cloudflare DNS, point the root domain at GitHub Pages using the records in GitHub's custom-domain documentation. Preserve email DNS records and game subdomain records. Enable Enforce HTTPS in Pages once its certificate is available.
6. Verify the portfolio and game links on the root domain. Open an existing approval email and check that it lands at the game subdomain with the same key. Credit is only granted after the owner submits the confirmation form.

The Actions workflow remains responsible for builds and deployment; no manual Wrangler deployment is needed for this portfolio.

- [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Cloudflare Worker custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
- [Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
