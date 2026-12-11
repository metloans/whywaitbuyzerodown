# Why Wait? Buy Zero Down — Washington launch prototype

A responsive Next.js prototype for an independent multi-lender mortgage lead-generation brand.

## Review without installing Node.js

Extract the ZIP and double-click `preview/index.html`. This is a **read-only offline review of all five program pages**, using local CSS and gradient image placeholders. The working questionnaire and navigation run in the Next.js project after Vercel deployment.

See `START-HERE.txt` and `QA_REPORT.md` for instructions and test limitations.

## Run locally

1. Install Node.js 20+.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Production deployment

1. Create a private Git repository for the project.
2. Import it into a commercial-usage-compatible Next.js hosting plan (e.g., Vercel Pro).
3. Test on the host's preview URL first.
4. After approval, add `whywaitbuyzerodown.com` and `www.whywaitbuyzerodown.com` as custom domains and follow the host's DNS instructions in GoDaddy.
5. Do not enable search indexing until the site has complete, reviewed licensing, provider identity, privacy and consent disclosures.

## Deliberate demo limitations

- A HubSpot callback form integration is included but gated off by default; no personal-data collection or CRM submission occurs through the website until specifically approved and enabled.
- No real lender matching; state and lender routing must be implemented after licensing/consent/compensation review.
- Quiz is educational only; results are not an underwriting decision.
- Calculator excludes several potential housing costs and is illustrative.
- External Unsplash photo and Google Fonts require internet access. Replace with appropriately licensed, locally hosted production assets.
- `robots: noindex` is intentional until compliance and content review are complete.

## Before launch

Confirm the legal entity operating the website, NMLS and Washington DFI advertising requirements, lead recipient licensing, RESPA Section 8 compliance, consent to contact and lead sharing, privacy policy, security/data retention practices, analytics consent, and current accuracy of program information. Obtain legal/compliance approval.


## Next-step request/scheduling preview (December 2026)

Every program page links to `/next-step?program=<slug>&mode=call|schedule`. The callback path contains a HubSpot form embed that only loads after explicit approval; the calendar remains a non-submitting preview until a public meeting URL is supplied. Setup and activation requirements are in `HUBSPOT-SETUP.md`. Return-to-results links only appear when quiz results are saved in the current browsing session. No GitHub, Vercel or GoDaddy settings were changed by this ZIP.


### HubSpot callback form integrated (approval gated)
The supplied HubSpot hosted form (portal 248335580) is in `app/next-step/HubSpotCallbackEmbed.tsx`, but it is *not activated by default*. See `HUBSPOT-SETUP.md` for precise activation instructions and required verification. Appointment scheduling still requires a HubSpot Meetings URL.
