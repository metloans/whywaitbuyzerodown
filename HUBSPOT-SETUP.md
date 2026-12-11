# HubSpot form integration — WhyWaitBuyZeroDown.com

## What is already wired in this review package
- The original HubSpot **new forms editor** embed was integrated into `/next-step` on the **Request a Call** tab.
- Script URL: `https://js-na2.hsforms.net/forms/embed/248335580.js`
- Public HubSpot portal ID: `248335580`
- Public HubSpot form ID: `155b576f-332a-405a-843f-ac7fc3ef32cb`
- App source: `app/next-step/HubSpotCallbackEmbed.tsx`.
- All five loan program guides link to `/next-step?program=<slug>&mode=call` or `mode=schedule`.
- The website shows the selected loan program **to the buyer**, but DOES NOT automatically populate HubSpot's program-of-interest CRM property. Verify that all form fields are linked to actual HubSpot Contact properties and configure/test program tracking separately.
- Switching between tabs keeps the hosted form mounted once initialized, preventing reinitialization issues on client-side navigation.

## Safe default: no live lead collection
The embed code is present but the script does **not load** until the site owner explicitly enables it. This build's default is preview-only. In Vercel, set the following **only after approval and a real staging test**:

- `NEXT_PUBLIC_LEAD_FLOW_APPROVED=true`  — enables the real HubSpot form (and booking if its URL is configured).
- `NEXT_PUBLIC_HUBSPOT_MEETING_URL=https://...` — optional approved HubSpot personal scheduling link (HTTPS). Leave unset until booked calendar is configured.

Do not add credentials or API keys to `NEXT_PUBLIC_*` values. Never use personal financial data in test submissions. Do not enter real consumer data into a preview.

## Before enabling the form
1. Confirm company/lender identity, NMLS advertising disclosures, privacy policy, data access and storage, TCPA/contact consent, RESPA referral practices and the ability to use an independently controlled HubSpot account for mortgage leads. Obtain any required approvals.
2. In HubSpot form editor, ensure every input (including `Mortgage Program of Interest`, `Preferred Callback Time`, `Additional Questions`, and the checkbox) is connected to the intended CRM Contact property. Fields showing **Not connected** may not save buyer answers.
3. Verify privacy/data processing notice and any consent checkbox are correct, not prechecked, and appropriately separate request-specific contact authorization from marketing consent.
4. Set HubSpot internal notifications to Michael Ross and verify assigned contact owner is Michael or the team process that creates that ownership.
5. Add the actual Vercel preview hostname AND final custom domain to HubSpot's external site domains/tracking settings as applicable. HubSpot says submissions from unregistered external domains can be marked spam. Install the HubSpot tracking code only following privacy and cookie/tracking review.
6. Configure/test program-of-interest mapping. This update only displays the program context on the website and instructs the visitor to confirm it; *automatic CRM prepopulation is not implemented*.
7. Test one authorized sample submission and validate the contact fields, notifications, consent and thank-you outcome **in HubSpot**, then test the handoff on mobile. Test appointment creation after a personal meeting URL is supplied.
8. After testing, enable the activation flag in Vercel and redeploy.

## Why there is no embedded booking calendar yet
The published callback form embed code does not contain a scheduling URL. The Schedule tab remains a demo until you provide your public HubSpot Meetings link. Do not guess or invent a booking URL.

## Sources
- https://knowledge.hubspot.com/forms/set-up-and-style-your-form-on-an-external-site
- https://knowledge.hubspot.com/forms/why-doesn-t-my-externally-embedded-hubspot-form-work
- https://nextjs.org/docs/app/api-reference/components/script
