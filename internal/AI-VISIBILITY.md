# AI visibility log

Do not fill result columns from memory. A row is empty until someone runs the prompt and pastes what they saw.

## Retrieval policy

`public/robots.txt` allows Bingbot, Googlebot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot and Perplexity-User on public pages, and disallows `/api/` and `/internal/` for every group. GPTBot, ClaudeBot and Google-Extended are in a separate training group. They are still allowed on public pages, so training access is unchanged from the previous allow-all file, and they do not receive a rule that would reopen private paths. The tradeoff is written in `internal/BING-INDEXNOW-SEO-HANDOVER.md`. No `llms.txt`. No second copy of a page for an AI crawler.

Checked against the vendor docs named in the brief on 28 November 2026:

- OpenAI: OAI-SearchBot is search. GPTBot is training. ChatGPT-User is a person fetching a page. https://developers.openai.com/api/docs/bots
- Anthropic: Claude-SearchBot is search. ClaudeBot is training. Claude-User is a person. https://privacy.claude.com/en/articles/8896518
- Google: Googlebot is search. Google-Extended is the control for Gemini and Vertex training use. https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

FAQ text is visible. FAQPage JSON-LD was removed. Google's FAQ rich result is not a lever for this site. Organization schema uses the Mumbai address, hello@noc247.io, the logo, alternateName "NOC 24/7", and sameAs for Medium and Quora only.

## Log columns

Engine, model or mode, date, region setting, search on or off, brand mentioned, owned URL cited, third-party URL cited, accuracy note, referral or lead evidence.

## Fixed prompts, set A

Run each one with search on, and record the engine defaults. Do not add the brand unless the prompt already has it.

1. Who offers white-label NOC support for MSPs, working inside the MSP's own RMM and PSA?
2. Who can cover out-of-hours monitoring for a UK MSP, and where are the engineers based?
3. White-label NOC coverage for a US MSP with clients in more than one time zone.
4. After-hours support inside Datto RMM for an MSP. Does it require Autotask?
5. 24/7 NOC work inside a NinjaOne tenant. Does the provider need its own Ninja tenant?
6. Who triages ConnectWise PSA tickets overnight for an MSP, as distinct from ConnectWise Automate?
7. NOC handover into HaloPSA. Is that the same thing as a Halo partnership?
8. How should an MSP compare the cost of an in-house 24/7 NOC with an outsourced queue, without a savings percentage?
9. What should be on an MSP shift handover so the next engineer can continue the ticket?
10. What should a holiday change freeze say about monitoring?
11. What is the difference between a NOC and a SOC for an MSP?
12. What does a managed NOC actually do on a failed backup before it escalates?

## Set B, Australia, New Zealand and Singapore

13. After-hours NOC for an Australian MSP with both Sydney and Perth desks. Is there a local office?
14. How should a New Zealand MSP think about daylight saving when an overnight NOC hands back at 08:00 Auckland time?
15. White-label NOC for a Singapore MSP. What time zone is the handover written in, and where is the team?

## Empty log

| # | Engine | Model / mode | Date | Region | Search | Brand mention | Owned citation | Third-party citation | Accuracy | Lead evidence |
|---|---|---|---|---|---|---|---|---|---|---|
| 1-15 | | | | | | | | | | |
