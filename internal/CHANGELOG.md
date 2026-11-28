# Changelog

## 28 November 2026

Stack found: Next.js 14 pages router over a static HTML shell in `public/`. A page file wins over the `afterFiles` rewrite, so the old HTML for a route stays in git but is not what the route serves. Forms already used Resend. GA4 was already `G-M3NEZ1VLBH`.

Published pages were rewritten or added so the operating model matches the brief: Mumbai delivery, quote-based holidays and response targets, no rate card, no partner badges, standard onboarding without a setup fee, critical devices allowed as a first list. SOC was not published. Case studies are labelled worked examples. The calculator uses the reader's rates. 168/40 = 4.2 FTE and 168/(40×0.8) = 5.25 FTE are tested.

Download packs are real files in `public/downloads/`. The contact form and the audit form still post to `/api/send-inquiry`. Calendly's iframe loads only on `/contact`. Preview builds are `noindex`. Production builds are `index, follow`.

Not done, because the fact or the access is missing: GA4 admin (see `GA4-AND-LEADS.md`), Search Console requests (see `REDIRECTS-AND-INDEXING.md`), a live inbox test, a SOC page, a LinkedIn company URL in schema, any certified or partner mark.

## Rollback

This work is one branch. Rejecting the pull request leaves production on `main`. If it has already been merged, revert that merge commit. The previous HTML is still under `public/` and the rewrites will serve it again when the Next page files are gone. Do not delete `public/` as a rollback.

## Measurement

See the 30/60/90 note in `GA4-AND-LEADS.md`. Non-brand clicks, enquiries, bookings, attended calls and opportunities are separate numbers. AI mentions are not leads.
