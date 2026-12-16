# Kris Pihlak's portfolio

Vue 3, TypeScript, and Vite, published to GitHub Pages whenever `main` is pushed.

The workflow builds, checks, and uploads the site before a separate deployment job starts. Each build attempt uses a unique artifact name, passed to deployment as a job output. To retry a failed deployment, use **Re-run failed jobs** so the successful build and its artifact are reused; rerunning all jobs produces a new artifact name.

## Portfolio content

The homepage presents a general personal portfolio: embedded development, web applications, Python tools, and automated testing. Project entries are maintained in `src/data/projects.ts`. Public descriptions are based on the linked project repositories. Motionlight is an ESP32 motion-controlled LED controller with separate C++ firmware and a Vue 3/TypeScript dashboard. The ESP32 serves the dashboard from LittleFS and exposes its local HTTP API; the entry links to the public source repository.

Experience and education entries are maintained in `src/data/background.ts`, based on the LinkedIn profile PDF supplied by the author. The Rollo Robotics description was separately reviewed and approved by the author. Keep the summaries concise and use only confirmed roles, dates, qualifications, and responsibilities. The source PDF is not published with the site.

Each project has a short description split into paragraphs covering its purpose and the implementation work. Snowbonanza appears alongside the other projects with the same text-only presentation, and links to the existing game collection. The homepage does not load the game artwork or game-specific stylesheet.

Each project shows the year it was worked on beside its category, with an optional `endYear` for work spanning multiple years. The Python projects use 2022 and the API/UI test automation uses 2024, as confirmed by the author rather than their incomplete Git histories. Connect Four shows 2025–2026 based on its repository history and covers the shared C# engine, console and Razor Pages interfaces, AI opponent, and JSON/SQLite storage.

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

## Search visibility

`npm run build` pre-renders the portfolio and game collection into complete HTML, then Vue hydrates them in the browser. The same components supply both versions. The build manifest maps pre-rendered image URLs to the production assets; `npm run check:build` verifies the published content, metadata, assets, and indexing files. The contact form becomes active after JavaScript loads; visitors without JavaScript can read all content and use the direct email link.

The homepage has a name-focused title and description, a canonical URL, sharing metadata, and `ProfilePage`/`Person` JSON-LD linking the visible GitHub and LinkedIn profiles. Both public pages have their own canonical URLs and are listed in `public/sitemap.xml`. `public/robots.txt` allows crawling and advertises the sitemap. The legacy credit-approval page keeps its `noindex, nofollow` tag and is excluded from the sitemap. Update the sitemap when adding another public page; use real content modification dates if adding `lastmod` fields.

After deploying:

1. Add `krismas.dev` as a Domain property in [Google Search Console](https://search.google.com/search-console/) and complete its DNS TXT verification in Cloudflare. Preserve existing DNS records. Verification tokens are account-specific and are not part of this repository.
2. Submit `https://krismas.dev/sitemap.xml` under Sitemaps.
3. Use URL Inspection on `https://krismas.dev/`, run the live test, and request indexing. Monitor the indexing report rather than repeatedly submitting the same URL.
4. Link this website from the matching GitHub and LinkedIn profiles. Keep LinkedIn's public profile visibility enabled if you want that profile discoverable too.

Search engines choose when to crawl, index, and rank a site. These changes improve access and identify the author; they do not guarantee an immediate listing or a particular position. See [Google's crawling guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).

## Contact inquiries

The contact form sends JSON to `https://snowbonanza.krismas.dev/api/contact`, reusing the existing Cloudflare Worker's email binding. The frontend remains on GitHub Pages; no new DNS records or third-party mail account are needed. The endpoint accepts requests from `https://krismas.dev` and `https://www.krismas.dev` only, including their CORS preflights. A localhost preview can display the form, but live sending is restricted to the portfolio origins.

Deploy the Snowbonanza repository's backend changes first, then deploy this portfolio. The Worker configuration includes `CONTACT_EMAIL_FROM=portfolio@krismas.dev`; this uses the already-onboarded sending domain and the existing verified recipient `krispihlak56@gmail.com`. The visitor's validated email becomes the Reply-To address; the sender and recipient cannot be chosen by the visitor.

The form accepts a name (80 characters), reply email (254 characters), and message (3,000 characters). It preserves the draft on failure. The endpoint caps body size, uses a honeypot, and enforces three send attempts per connecting IP per UTC hour plus fifty overall per UTC day. D1 stores expiring rate counters with time-bucketed IP hashes; contact names, email addresses, and messages are emailed, not stored in the database. Quotas are reserved atomically and also apply to failed mail attempts. The checks use fake senders; no automated test delivers real email.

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
