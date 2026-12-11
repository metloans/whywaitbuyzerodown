# Why Wait? Buy Zero Down — Review Build QA

Checked December 10, 2026. Scope: Washington launch demo, five full program guides.

## Automated checks passed

- TypeScript/TSX syntax parsed successfully for 6 source files (Next.js runtime build not performed).
- `lib/programs.ts` validated for all five guides: content, benefits, qualification details, FAQs, official sources and related-program links.
- The home page contains explicit links to all five program guides.
- Questionnaire result buttons route to all five program guides and save/restore prior questionnaire state via browser session storage.
- The independent VA page and four dynamic guide routes are included, along with the `/programs` directory.
- Offline HTML review: 6 pages, 73 total anchor/stylesheet links checked, 0 broken internal paths or anchor destinations. 9 distinct external official information URLs linked.
- Both production and offline-preview CSS parse successfully.
- Every guide links back to the program directory or homebuyer options.

## Mortgage-content checks

Source materials reviewed from U.S. VA, USDA Rural Development and WSHFC Here to Home. The 2026 WSHFC Covenant pre-reservation/counseling update is reflected in the Covenant guide. The distinction between 0-down first mortgage options and repayable down payment assistance is maintained. Actual interest rates, eligibility, allocations and lending decisions must always be confirmed before public use.

## Important uncompleted checks

- A full `npm run build` could not be run here because the environment cannot resolve `registry.npmjs.org`; dependencies were not downloaded. Next.js runtime deployment remains to be verified on Vercel.
- A headless Chromium screenshot attempt did not complete in this environment. Visual browser QA at desktop and mobile sizes is pending a deployed preview URL.
- External government/WSHFC URLs were cross-referenced with official indexed content, but live browser-click/HTTP availability on every external site has not been independently confirmed from this restricted runtime.
- Hero photos and Google Fonts in the Next.js site are external resources; production asset reliability and licenses need a final review. The included **offline preview** replaces external images with gradient placeholders and uses local CSS so its informational pages can be viewed without Node.js or internet.

## Launch blockers intentionally retained

No consumer leads are collected or transmitted. The site remains `noindex` for review. Before public launch: approve operator identity, NMLS and state licensing disclosures, privacy policy, consumer consent and data security, lender matching and any compensation model, accurate program details, and imagery rights.

## Program routes

- `/programs` — directory
- `/programs/va-zero-down` — VA
- `/programs/usda-zero-down` — USDA
- `/programs/home-advantage` — WSHFC Home Advantage
- `/programs/house-key-opportunity` — WSHFC House Key Opportunity
- `/programs/covenant-homeownership` — WSHFC Covenant
