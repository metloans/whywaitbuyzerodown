# HubSpot integration and operational verification

The Next.js website now directly mounts the published HubSpot form and the live meeting widget on `/next-step`, with separate callback and booking tabs. No activation flag or secrets are required. The form embed and meeting link were provided by the site owner in this conversation.

## Connected resources

- Form: portal `248335580`, form `155b576f-332a-405a-843f-ac7fc3ef32cb`, hosted script `https://js-na2.hsforms.net/forms/embed/248335580.js`.
- Booking calendar: `https://meetings-na2.hubspot.com/michael-r` using HubSpot's meeting embed plus an external-link fallback.
- `app/next-step/HubSpotCallbackEmbed.tsx` and `HubSpotMeetingEmbed.tsx` contain integration code.
- The site uses a new `/privacy` route and has `/thank-you` ready for a future optional redirect. HubSpot itself still controls the actual thank-you message or redirect selected in the form editor.

## Operational checklist

1. **Add the actual deployed hostname** as an Additional site domain in HubSpot Settings -> Tracking & Analytics -> Tracking Code -> Advanced Tracking (or Settings -> Tracking code for some Free accounts). Unregistered-site-domain submissions can be marked spam.
2. In HubSpot Forms -> Request a Call -> Edit -> Settings -> Submission settings, use **Add users to notify** and select Michael. This is important even if no contact owner is set.
3. Verify that every field is connected to a HubSpot Contact property and that phone, email and acknowledgment values appear on the submitted Contact record.
4. Confirm contact-request checkbox is unchecked until the user chooses it; keep separate optional marketing consent distinct. Publish an approved privacy policy and employer/NMLS advertising information before marketing the public page.
5. To prefill Mortgage Program of Interest, confirm the property's internal HubSpot name (the website currently sends `mortgage_program_of_interest` as an additional URL query parameter on individual program-guide links). If the internal name differs, update the URLs or field mapping, then perform a real test. The displayed program title alone does not insert data in HubSpot.
6. Book one appointment under a test identity. Ensure HubSpot sends a confirmation, it appears on the Google Calendar connected to the correct account, and the correct 30-minute phone location/time zone is shown.
7. **Phone number gap:** the current HubSpot Meetings form asks for name and email. For a telephone appointment, ask for a number with a supported HubSpot meeting-form field or have the visitor submit the callback form using the same email address. Do not claim phone data is recorded by booking alone.
8. If HubSpot shows an inline thank-you message, no action is required. To use a separate thank-you page, choose a redirect to `https://YOUR-VERCEL-DOMAIN/thank-you` after it is deployed.
9. Zoom integration remains a future feature, not active now.

## Testing limits

Syntax and source-link checks passed. Full Next.js build could not be run because npm registry DNS was unavailable. Only the live Vercel deployment and HubSpot account can confirm successful delivery, storage, email notifications and booked appointments.

Sources:
- https://knowledge.hubspot.com/forms/set-up-and-style-your-form-on-an-external-site
- https://knowledge.hubspot.com/reports/set-up-sources-tracking
- https://knowledge.hubspot.com/forms/set-up-your-form-submission-notifications
- https://knowledge.hubspot.com/meetings-tool/embed-the-meeting-widget-on-a-page
- https://knowledge.hubspot.com/forms/can-i-auto-populate-form-fields-through-a-query-string
