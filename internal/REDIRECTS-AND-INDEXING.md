# Redirects, canonicals, sitemap, indexability

Checked against production on 28 November 2026 with HEAD requests, then re-implemented in this branch.

## What production already did

| Request | Status seen | Lands on |
|---|---|---|
| http and https `noc247.io` (non-www) | 308 | `https://www.noc247.io` plus the same path |
| `/blog/reduce-rmm-alert-noise`, `/blog/cost-to-build-24x7-noc`, `/blog/l1-l2-l3-it-support`, `/blog/what-is-a-noc` | 200 | themselves |
| Trailing slash on those posts | 308 | the same path without the slash |
| Long GitHub repo slugs (`What-a-24-7-NOC-really-costs-to-run-in-house`, `How-to-cut-RMM-alert-noise-without-missing-the-one-that-matters`) | 308 | the short slug |
| `/blog/%5Bslug%5D` | 308 | `/blog` |
| `/services`, `/testimonials` | 308 | `/managed-noc-services-for-msps` |
| `/noc247-calculator` | 308 | `/calculator` |
| `/outsourced-noc`, `/rmm-integrations`, `/blog/how-to-set-up-a-noc`, `/blog/Top-5-MSP-Trends`, the long "We call NOC247 a NOC" slug | 200 | themselves |
| `/in` | 404 | left as 404. Do not add an India section and do not redirect this to the homepage |

The historical GSC 404s for the four short blog slugs and the literal `[slug]` link are already redirects or 200s on production. This branch keeps those redirects in `next.config.js` and the `[slug]` redirect in `pages/blog/[slug].jsx`. No new mass redirect to the homepage was added. No self-redirect was added.

The sixth 404 was not identifiable from the repo or from the sitemap. It is an open GSC lookup. See `GSC-ACTIONS.md`.

## Canonicals

Every Next page sets `link rel=canonical` to `https://www.noc247.io` plus the path, without a trailing slash and without a query string. Internal links use those paths. There is no hreflang. Regional pages are different pages, not locale copies.

## Sitemap

`/sitemap.xml` is rewritten to `/api/sitemap` before static files. The generator reads `lib/routes.js`. New commercial and resource URLs are included. `/internal` is not included. The SOC draft is not included. `public/sitemap.xml` is not the file Google should fetch. The rewrite wins.

Blog posts still come from the GitHub repos marked `[blog]`. The partner-choice article is listed once, not twice.

## Indexability

Production robots meta on these pages is `index, follow`. A Vercel preview build sets `NEXT_PUBLIC_ROBOTS` to `noindex, nofollow` via `next.config.js` when `VERCEL_ENV=preview`. Production builds do not.

`/outsourced-noc` stays in the sitemap and the navigation. Its copy is the commercial handoff of a queue, not a second managed-NOC article. `/blog/reduce-rmm-alert-noise` stays the canonical alert-noise URL and now links to the audit, the backup flow, the handover checklist and the tool hub.

## GSC actions for Mihir

Do these in Google Search Console for the `https://www.noc247.io` property, after this branch is merged to production. Do not request indexing on the Vercel preview host.

1. Open Sitemaps. Confirm `https://www.noc247.io/sitemap.xml` is the submitted sitemap and that the last read succeeded after the merge.
2. Open Pages, or the Indexing report. For each URL that was "Crawled - currently not indexed", use URL inspection and compare the live HTML with this branch. The two named in the brief were `/blog/reduce-rmm-alert-noise` and `/outsourced-noc`. If the inspected URL is the new version, choose Request indexing.
3. Open the Not found report. For each of these, URL inspection should now show a redirect or a 200, then choose Validate fix:
   - `/blog/[slug]` (the brackets were a literal link)
   - non-www `/blog/reduce-rmm-alert-noise/`
   - `/blog/cost-to-build-24x7-noc`
   - `/blog/l1-l2-l3-it-support`
   - `/blog/what-is-a-noc`
4. Export the Not found list and find the sixth URL. If it is a real retired page with a single successor, add one redirect in `next.config.js`. If it has no successor, leave the 404. Do not point it at the homepage.
5. URL inspection for the new URLs after merge, then Request indexing: `/datto-rmm-noc`, `/connectwise-psa-noc`, `/halo-psa-noc`, `/noc-service-levels`, `/noc-services-for-msps-us`, `/noc-services-for-msps-australia-new-zealand`, `/noc-services-for-msps-singapore`, `/servicenow-noc-support`, `/enterprise-noc-services`, `/resources/msp-holiday-change-freeze-runbook`, `/resources/msp-shift-handover-checklist`, `/resources/noc-sop-library`, `/resources/connectwise-p1-escalation-runbook`.
6. Confirm `/in` is a 404 and that no one has added it to the sitemap.
7. In the redirects or page report, confirm the non-www host still 308s to www. Do not remove that rule.
