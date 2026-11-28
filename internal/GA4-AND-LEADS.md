# Measurement

Measurement ID already on the site: `G-M3NEZ1VLBH`. One gtag snippet, in `pages/_app.js`. `send_page_view` is false there so `components/Analytics.jsx` can send a single page_view on load and on client navigations. Vercel Analytics and Speed Insights are unchanged. There is no consent banner in the repo. None was added.

This environment cannot open GA4 admin. The steps below are still to be done by Mihir. Do not treat GA4 configuration as finished.

## Events the site sends

| Event | When | Parameters | When it must not fire |
|---|---|---|---|
| `page_view` | First paint and client route change | `page_path`, `page_location`, `page_title`. Email-like query values are stripped | |
| `scoping_call_click` | Click on a link to `https://calendly.com/noc247-scoping-call/30min` or any link marked `data-scoping-call` | `link_url`, `page_path` | Not on form success |
| `generate_lead` | The enquiry API returns success | `lead_type`: `enquiry`, `audit`, or `asset` | Not on validation failure, not on a 500, not on a second click while the first request is in flight |
| `scoping_call_booked` | `postMessage` from origin `https://calendly.com` whose `data.event` is `calendly.event_scheduled` | `page_path` | Not inferred from a click. Other Calendly origins are ignored |
| `file_download` | Click on `/downloads/` or `data-download`, once per file per 2 seconds | `file_name`, `file_extension`, `link_url` | A second click inside 2 seconds |

No names, emails or company names are put on events or on the analytics page path. The Calendly embed and the outbound Calendly link copy `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` and `utm_term` from the landing URL when those values are short tokens. Internal links do not carry UTMs.

Campaign values used in drafts: email `utm_source=apollo&utm_medium=email&utm_campaign=<campaign>`; organic LinkedIn `utm_source=linkedin&utm_medium=social`; paid social uses `utm_medium=paid-social` only when an ad exists. `utm_content` examples: `sheenal_a`, `mihir_a`. Lower case.

## Form behaviour checked in code and unit tests

`lib/inquiry.test.js` covers a valid short enquiry, a QA-marked submission, a missing email, and the honeypot. The API still uses Resend to `hello@noc247.io`. If the keys are missing it returns 500 and the form keeps the typed values so the person can retry. A duplicate payload inside 15 seconds returns success and does not send a second email. QA is detected from company `QA...`, email `qa@noc247.io`, or `[QA]` in the requirement, and the subject is prefixed `[QA]`.

What was not tested here: a real message arriving in the inbox, a real Calendly booking, and a phone-sized browser. The contact page is the only page that loads the Calendly iframe. Other pages link out. Mobile labels are real `<label>` elements. Errors use `aria-invalid` and `role="alert"`. The button shows "Sending…" and ignores a second click.

## GA4 admin steps still required

In GA4, property for `G-M3NEZ1VLBH`:

1. Admin, Data streams, the web stream for www.noc247.io. Confirm the measurement ID matches. Do not add a second Google tag.
2. Enhanced measurement. Open the gear. Uncheck File downloads. The site sends `file_download` itself. If the box stays on, each download is counted twice.
3. Admin, Events. After a week of traffic, mark `generate_lead` and `scoping_call_booked` as key events. Do not mark `scoping_call_click` as a key event. A click is not a booking.
4. Admin, Custom definitions, Create custom dimension. Scope: Event. Dimension name: Lead type. Event parameter: `lead_type`. Description: enquiry, audit or asset.
5. Admin, Data filters. Create an internal traffic filter once Mihir has the office IP or a query flag the team will use. Do not invent an IP in the site code.
6. Reports, Traffic acquisition. Add a comparison for session campaign. Keep non-brand queries in Search Console, not by stuffing brand into GA4.
7. Do not build a key event from page views of `/contact` or from Calendly clicks.

## Lead tracker

Keep this outside the website. A sheet is enough. Partners (referral agreements, tool vendors) go on a separate tab so they are not counted as MSP enquiries.

| Field | Meaning |
|---|---|
| Date | When the form or booking arrived |
| Source | `utm_source` or "direct" or "organic" |
| Medium | `utm_medium` |
| Campaign | `utm_campaign` |
| Content | `utm_content`, for example `mihir_a` |
| Landing page | Path only |
| Lead type | enquiry, audit, or asset |
| Requirement | The words they typed. Not copied into GA4 |
| Qualified | Yes or no, by a person, against the scope we can actually staff |
| Booked | Yes when `scoping_call_booked` fired or the calendar shows the event |
| Attended | Yes only after the meeting happened. GA4 does not know this |
| Opportunity | Yes when there is a quote in draft or sent |
| Outcome | Won, lost, or no decision. Leave blank until then |

## 30, 60 and 90 day read

No target is a forecast.

- Day 30. From Search Console, non-brand clicks and impressions for the URLs in the keyword map, separately from branded `noc247` queries. From GA4, `generate_lead` split by `lead_type`, and `scoping_call_booked`. Do not add clicks and enquiries together.
- Day 60. Add attended calls from the calendar, counted by a person. Add opportunities from the sheet. Keep audits and asset downloads in their own columns.
- Day 90. Compare the same four numbers with day 30: non-brand clicks, successful enquiries, confirmed bookings, attended qualified calls. Opportunities stay separate. AI-search notes in `AI-VISIBILITY.md` are not leads and are not added to the enquiry count.

If a number is missing because admin access was not finished, write "not configured" rather than zero.
