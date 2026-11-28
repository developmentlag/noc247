# Implementation checklist

28 November 2026. P0, P1 and P2 were treated as order of work, not as a reason to stop.

| Item | State |
|---|---|
| Inspect stack before editing | Done. Next.js pages over a static `public/` shell |
| Claims register | Done. `CLAIMS-REGISTER.md` |
| Keyword map | Done. `KEYWORD-MAP.md` |
| Contact form, same provider, QA flag, separate lead types | Done in code and unit tests. Inbox delivery not re-tested (no Resend key here) |
| UK and RMM titles | Done. `TITLE-LOG.md` |
| Historical 404s | Rechecked live. Already 200 or 308. Sixth 404 unknown. `/in` left as 404 |
| Outsourced NOC and alert-noise indexing | Outsourced page rewritten and kept. Alert-noise article linked onward. GSC requests are for Mihir |
| Unsupported prices, minutes, offices, certifications | Removed from the pages this branch serves |
| Service, tool, region, resource, case templates | `ContentPage` plus distinct copy. Case studies relabelled |
| SOC page | Blocked. Internal draft only |
| Calculator and comparison, with tests | Done. 4.2 and 5.25 covered |
| Pricing, about, homepage | Done |
| Resource packs as real files | Done under `/downloads/` |
| GA4 events and UTM into Calendly | Done in code. Admin steps outstanding |
| Schema, robots, no hreflang | Done. FAQPage removed |
| Off-site drafts | Done under `internal/offsite/`. Not sent |
| Build and unit tests | Passed in this environment |
| Preview deploy | Happens when the PR is pushed. Not claimed live until Vercel comments |
| Merge to production | Not done. Mihir merges |
