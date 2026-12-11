# HubSpot callback integration QA checklist

- Verify runtime-injected hosted script URL, NA2 region, portal 248335580, form UUID 155b576f-332a-405a-843f-ac7fc3ef32cb.
- Verify form script not added unless `NEXT_PUBLIC_LEAD_FLOW_APPROVED=true`.
- Verify `/next-step?program=home-advantage&mode=call`, `/next-step?program=va-zero-down&mode=call`, and other program routes preserve program heading.
- Verify switching to Schedule and back does not unmount a loaded HubSpot iframe.
- Verify scheduling stays unavailable until a real meetings URL is supplied.
- Confirm public form script URL is not a private credential.
- Validate site build in Vercel; test form content and submission only after privacy and consent approval.
- HubSpot field property mapping, form handling, notifications, production deployment and end-to-end submission have NOT been verified in this offline package.

## Specific static QA evidence
- TSX/TS source is parsed without syntax errors using global TypeScript.
- HubSpot URL, portal ID, region, and form UUID were compared literally against the owner-supplied embed code.
- Callback panel remains mounted across its call/schedule tab switch after first open.
- When the activation flag is missing, no embed script or active submission is rendered.
- An end-to-end HubSpot hosted iframe render, production Next.js build, notifications and actual submissions have not been tested.
