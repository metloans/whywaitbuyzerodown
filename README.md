# Why Wait? Buy Zero Down — HubSpot callback + meetings activation

This Next.js project is configured to show the **real published HubSpot Request a Call form** and the **real HubSpot Meetings booking calendar**, with no visitor-facing demo notices. The five mortgage program pages link to both options at `/next-step`.

## Deploy to existing GitHub / Vercel site

1. Unzip this archive.
2. **Open the inner `whywaitbuyzerodown` folder and upload its contents** at the root of `metloans/whywaitbuyzerodown` on GitHub's `main` branch. In particular, ensure GitHub accepts changes to the existing `app` folder. `package.json` stays at repository root.
3. Commit the changes. The already-connected Vercel project should rebuild automatically.
4. In Vercel **Deployments**, confirm the newest commit is **Ready**. Open your production Vercel URL and visit `/next-step?program=home-advantage&mode=call`.
5. Test both tabs, then the program-specific links on all five guides.

No new environment variables are needed for these two integrations. Public HubSpot embed IDs and the public meeting link are configured in the source code, NOT private API tokens.

## Live integrations

- Callback form: `app/next-step/HubSpotCallbackEmbed.tsx` (HubSpot portal `248335580`, form `155b576f-332a-405a-843f-ac7fc3ef32cb`).
- Calendar: `app/next-step/HubSpotMeetingEmbed.tsx` (`https://meetings-na2.hubspot.com/michael-r`). Includes HubSpot's external meeting widget and a direct booking link if the widget is blocked.
- Program pages: VA, USDA, WSHFC Home Advantage, House Key Opportunity, and Covenant.
- Privacy Notice: `/privacy`. Based on stated site ownership and independent account setup; **review the published contact address and all privacy/licensing language before marketing publicly**.
- Confirmation page: `/thank-you`, available if you later switch the HubSpot form from an inline confirmation to a redirect. The current HubSpot form's submit behavior remains controlled by the HubSpot dashboard.

## Required HubSpot checks

- In HubSpot forms, ensure **every field is connected to a CRM property**, especially Mortgage Program of Interest and Contact Consent.
- Ensure the request checkbox is **unchecked by default** and distinguish requested contact from optional marketing consent.
- Turn on **real-time submission notifications to Michael Ross** under the form's Submission settings. Website code cannot do that by itself.
- Add the actual Vercel hostname as an **Additional site domain** under HubSpot's Advanced Tracking / Tracking Code settings. Otherwise valid external form submissions may be marked spam.
- The program pages pass a likely `mortgage_program_of_interest` query parameter. **Confirm the internal HubSpot property name and test one contact record**; prefill is not guaranteed if the internal property name differs.
- The HubSpot meeting form currently asks for name/email, not phone. For phone consultations, either collect a phone number on the booking form through available HubSpot options or ask a test booking contact to submit the callback form with the same email. Do not assume phone numbers were captured from bookings.
- Connect the intended Google calendar and verify time zones and availability so bookings are conflict-free. Zoom is not connected.

The site uses `robots: noindex` until advertising, provider/NMLS, privacy, contact consent and any referral-fee/compliance review is complete. It does not run underwriting or collect loan applications. **The live callbacks and appointments become publicly accessible once deployed**, so test with your own information rather than real customer details until those reviews are complete.

## Build checks performed here

- 13 TS/TSX source files transpile-parse without syntax errors.
- The stylesheet parsed without CSS syntax errors.
- All intended routes and integration IDs were found in the source.
- A complete `next build`, the hosted third-party widgets, actual submissions and bookings must be verified in Vercel/browser. This working environment cannot access `registry.npmjs.org` (DNS `EAI_AGAIN`).
