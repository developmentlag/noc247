# Bing, IndexNow and technical SEO handover

Internal only. Do not publish this file, the keyword map, or the logs on a public route.

Standing rule for the operational copy: the responsibility table and the alert-to-ticket-to-handover flow are factual operating specs. Do not label them as an example, an illustration, or a worked example. Case study pages were not edited. They still carry the existing scenario banner because those pages stay as they are.

## What changed

| Area | Files |
|---|---|
| IndexNow key | `public/55824d6d4744f25d61ddcdbd24fabaa0.txt` (the file body is the key and nothing else) |
| IndexNow submitter | `lib/indexnow.js`, `lib/indexnow.test.js`, `scripts/indexnow-submit.mjs`, `.github/workflows/indexnow.yml` |
| Robots and response headers | `public/robots.txt`, `next.config.js` |
| Sitemap dates | `lib/content-dates.js`, `lib/sitemap.js`, `pages/api/sitemap.js` |
| Homepage search metadata | `public/index.html`, `public/assets/index-m2c7z_lt.js` (meta description, Organization and Service JSON-LD, Calendly events). Visible homepage layout was not changed |
| Shared organization coverage | `lib/site.js` `areaServed` |
| Operating specs | `content/site/services.js`, `content/site/workflow.js` on managed NOC, white-label NOC, and the UK page flow |
| Insights breadcrumb | `pages/blog/index.jsx` |
| Measurement | `lib/analytics.js`, `components/Analytics.jsx`, homepage bundle click and booking handlers, `internal/GA4-AND-LEADS.md` |
| Tests | `lib/analytics.test.js`, `lib/indexnow.test.js`, `lib/seo-policy.test.js` |

There is no public IndexNow API route. Submission runs only in GitHub Actions after a push to `main`, or from a manual workflow dispatch.

## URLs this branch changes in substance

| URL | What a crawler will see after merge |
|---|---|
| `https://www.noc247.io/` | Meta description is 141 characters. Organization and Service `areaServed` are the United States, the United Kingdom, Australia, New Zealand and Singapore. The old "exclusively to MSPs in the US and UK" schema sentence is gone |
| `https://www.noc247.io/managed-noc-services-for-msps` | Responsibility table and alert-to-ticket-to-handover flow |
| `https://www.noc247.io/white-label-noc-services` | Opens with which provider supports MSPs: NOC247. Spec table, Service JSON-LD, responsibility table and the alert flow |
| `https://www.noc247.io/noc-vs-in-house` | Opens with how an in-house NOC compares with outsourcing to NOC247. Comparison table uses the existing 4.2 and 5.25 FTE arithmetic and does not add a price |
| `https://www.noc247.io/noc-services-for-msps-uk` | The shared flow diagram title and steps |
| `https://www.noc247.io/blog` | Visible breadcrumb and `BreadcrumbList` |
| `https://www.noc247.io/sitemap.xml` | `lastmod` from `lib/content-dates.js`, not the build clock |
| `https://www.noc247.io/robots.txt` | Search and retrieval bots named; `/api/` and `/internal/` disallowed |
| `https://www.noc247.io/55824d6d4744f25d61ddcdbd24fabaa0.txt` | IndexNow key file |

Pricing, the calculator, case studies, the MSP lead gen page, and the visible homepage body were not rewritten.

## Configuration

IndexNow posts `{ host, key, keyLocation, urlList }` to `https://api.indexnow.org/indexnow`.

- Host allowlist: `www.noc247.io` only. Apex, other hosts, query strings, userinfo, and `/api/` or `/internal/` are rejected.
- The workflow runs on push to `main` and on `workflow_dispatch`.
- It waits until the key file returns 200 with the key and `X-Commit-Sha` matches the commit, then checks each changed URL. Added and modified URLs must return 200 with that commit. Deleted URLs must return 404 or 410, and they are still submitted.
- A push whose diff has no public page source submits nothing.
- Shared files such as `content/site/services.js` map to the routes that render them, not to the whole sitemap.
- `pages/blog/[slug].jsx` is not expanded to every post. Those bodies live in other repositories. Use workflow dispatch with the canonical URL.
- Transient 429 and 5xx responses retry with backoff at 1s, 2s, 4s, capped at 30s, four attempts maximum. 400, 403 and 422 are not retried.
- Logs are JSON lines: timestamp, URL, change type, HTTP status, attempt, result. The key and the response body are not logged.

`lastmod` for static routes is the date in `lib/content-dates.js`. Update that date when the route's copy or search metadata changes. Blog `lastmod` still comes from the post's `dateModified` or `datePublished`, and only the `YYYY-MM-DD` portion is emitted. A missing blog date omits `lastmod` rather than using the build time.

Response headers:

- Production and local: `X-Robots-Tag: index, follow` on public routes.
- `VERCEL_ENV=preview`: `X-Robots-Tag: noindex, nofollow` on public routes.
- `/api/` and `/internal/`: `noindex, nofollow` in every environment.
- When Vercel provides `VERCEL_GIT_COMMIT_SHA`, responses also send `X-Commit-Sha`. IndexNow uses that to see that the new deployment is the one being submitted.

HTML meta robots on Next pages still follow `NEXT_PUBLIC_ROBOTS` (`noindex, nofollow` on preview, `index, follow` otherwise). The static homepage meta robots stay `index, follow` in the file. Preview protection for that file is the response header, which is the stricter signal when both are present.

## Training crawlers and retrieval crawlers

Search and user-triggered retrieval are allowed on public pages: Bingbot, Googlebot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User.

Training crawlers are a separate group: GPTBot, ClaudeBot, Google-Extended. They remain allowed on public pages, which is the same outcome as the previous allow-all file. They are disallowed on `/api/` and `/internal/`, like every other agent. Naming them separately means a later decision to block training is a change to that group only (`Disallow: /` under those three agents). It does not have to touch the search group.

Tradeoff: leaving training crawlers allowed means public page text can enter training sets. Blocking them can reduce appearance in products that answer from a training corpus rather than a live fetch. It does not, by itself, block Bing, Google, or the user-triggered fetchers above. Those are the ones that ground an answer in the live page. Do not add a `User-agent: *` / `Disallow: /` rule. That would also block search.

## Keyword to URL

The full cluster table stays in `internal/KEYWORD-MAP.md`. Priority URLs for this work:

| Primary keyword | Canonical URL |
|---|---|
| Managed NOC services for MSPs | `/managed-noc-services-for-msps` |
| White label NOC services | `/white-label-noc-services` |
| UK after hours NOC support | `/noc-services-for-msps-uk` |
| NOC services for US MSPs | `/noc-services-for-msps-us` |
| NOC services for Australian MSPs | `/noc-services-for-msps-australia-new-zealand` |
| NOC support for Singapore MSPs | `/noc-services-for-msps-singapore` |
| RMM NOC integrations | `/rmm-integrations` |
| NinjaOne NOC services | `/ninjaone-noc` |
| Datto RMM NOC services | `/datto-rmm-noc` |
| ConnectWise Automate NOC | `/connectwise-noc` |
| ConnectWise PSA NOC | `/connectwise-psa-noc` |
| HaloPSA NOC | `/halo-psa-noc` |
| 24/7 NOC coverage | `/247-noc-support` |
| Outsourced NOC pricing | `/pricing` |
| In-house NOC vs outsourced | `/noc-vs-in-house` and `/calculator` |
| After-hours alert audit | `/free-alert-audit` |
| Company facts | `/about` |
| Case studies | `/case-studies` and the four region URLs |

No hreflang. No `/in/` section. The SOC draft stays in `internal/drafts/` and is not in the sitemap.

## Measurement

Exact event names are in `internal/GA4-AND-LEADS.md`.

- `scoping_call_click` and `book_call_click` fire together on a Calendly click, once per URL per 2 seconds.
- `scoping_call_booked` and `schedule_call` fire together on `calendly.event_scheduled` from `https://calendly.com` only.
- `generate_lead` fires on a confirmed form or gated-download success, with `lead_type` of `contact`, `audit`, or `asset`. The built client chunk contains `generate_lead` with `lead_type:"asset"`. A booking does not send `generate_lead`. Email-like parameter values are dropped.

GA4 Admin still has to mark the key events and create the `NOC247 acquisition` channel group for Bing organic, Bing paid, and AI referral. This repository cannot do that.

## Off-site drafts

Do not post these. `internal/offsite/` is reference material for a later decision by Mihir.

- Directory and pitch notes still mention where the engineers are based. That sentence stays off marketing pages. The street address stays in Organization schema, About, and Contact.
- Do not create a review profile, a partner badge, or a customer count.
- The joint-workflow and editorial pitches are drafts. They are not a partnership announcement.

## Rollback

Revert this pull request. That removes the workflow, the key file, the robots changes, the sitemap dates, the homepage schema correction, and the operating-table copy.

If the key file is removed while a submission is in flight, IndexNow returns 403 until the file is restored at the same URL. The key is public by design. Rotating it means a new 32-character lowercase hex file, an update to `INDEXNOW_KEY` in `lib/indexnow.js`, and a deploy before the next submission.

`X-Commit-Sha` is only a deployment check for the workflow. Removing the header means the workflow will wait until timeout and submit nothing, which is the safe failure.

## First week after merge

1. Confirm the Vercel production deployment for `main` is the one serving `https://www.noc247.io`.
2. Open `https://www.noc247.io/55824d6d4744f25d61ddcdbd24fabaa0.txt` and confirm the body is the key alone, status 200.
3. Open the IndexNow workflow run for that commit. A run with no public page diff should log `no_public_url_changes` and submit nothing. This merge does change public pages, so it should submit the changed canonical URLs after the key and the URLs are live.
4. In Bing Webmaster Tools, confirm the site property is `https://www.noc247.io` and submit `https://www.noc247.io/sitemap.xml` if it is not already there. URL-inspect the homepage. The description should no longer be flagged for length, and the schema should list five countries.
5. In Google Search Console, confirm the same sitemap for the www property. Do not inspect the Vercel preview host.
6. In GA4, mark `generate_lead`, `scoping_call_booked`, `schedule_call`, `scoping_call_click` and `book_call_click` as key events. Add the channel group from `GA4-AND-LEADS.md`. Uncheck enhanced measurement file downloads if it is still on.
7. Read one managed page and the white-label page and confirm the responsibility table is present.

## 30, 60 and 90 day review

No target here is a forecast. If GA4 admin was not finished, write "not configured" rather than zero.

- Day 30. From Bing Webmaster and Search Console, indexed count and crawl errors for the URLs in the keyword map, separately from branded `noc247` queries. Confirm IndexNow runs on later `main` pushes only when a public page changed. From GA4, `generate_lead` by `lead_type`, and `scoping_call_booked`. Check the Bing organic and AI referral channels only after the channel group exists.
- Day 60. Add attended calls from the calendar, counted by a person. Add opportunities from the lead sheet. Keep audits and asset downloads in their own columns. Note any URL that IndexNow submitted and that is still unknown to Bing.
- Day 90. Compare non-brand clicks, successful enquiries, confirmed bookings, and attended qualified calls with day 30. Decide whether the training-crawler group should stay allowed. That decision is a robots change, not a new page.

## Validation already run on this branch

- `npm test`: 33 tests passed, including URL mapping, diff add/modify/delete, host checks, dedupe, retry, sitemap dates, robots groups, homepage description length, five-country schema, and `lead_type=asset`.
- `npx next build`: compiled and generated the static pages. The repo has no ESLint config, so `next lint` was not given a new config. The build's own "Linting and checking validity of types" step completed.
- Built client chunk `.next/static/chunks/pages/_app-8dde98be7816250b.js` contains `d("generate_lead",{lead_type:"asset"})`.
- Local `next start` crawl: 42 public routes and 48 sitemap URLs returned 200 with the expected canonical, `index, follow`, and no soft 404. Internal links in that set returned 200. `/api/refresh-blogs` returned `X-Robots-Tag: noindex, nofollow`. The key file body matched the key. `VERCEL_ENV=preview` resolves the public header to `noindex, nofollow`.

## Still pending after merge

- The Vercel preview URL for this pull request, and a production check of the key file, homepage description, and schema on `https://www.noc247.io`.
- The IndexNow GitHub Action, which does not run until the commit is on `main`.
- Bing Webmaster and Search Console submission and URL inspection.
- GA4 key events and the custom channel group.
