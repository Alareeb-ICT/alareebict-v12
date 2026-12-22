# Release checks
The package is a V12 staging review candidate. Local validation covers logic, interactive DOM behavior and archive integrity. No production deployment or live Odoo sign-off is included.

From the extracted root run:
    python3 -B tests/policy_test.py
    node tests/frontend.cjs
    node tests/transport.cjs
    sha256sum -c CHECKSUMS.sha256

Python tests compile addon code, parse XML, and check Riyadh scheduling, service copy, email escaping, Teams URL rules, ICS, phone validation, reminder eligibility and slot overlap. Node tests use a DOM stub and a mocked HTTP transport. They cover bilingual routes and service mapping, phone formats, the visible prefix in generated markup, provisional completion, network error and conflict handling. The production transport mock also verifies a network alert can be retranslated after changing language. Additional local checks ran against the actual standalone V12 HTML using a headless Chromium-based Qt WebEngine DOM (39 interaction checks and 65 route/link checks, all passed; 54 localized routes, 1,487 rendered links, 190 booking links, zero old website or old appointment links). Browser DOM checks are not visual layout inspection; staging desktop/mobile visual checks remain required. No live Odoo, SMTP, calendar, Teams execution or actual inbox delivery is asserted.

## Required on staging before approval
Mohamed must review ODOO_REVIEW_EN.md and approve the Odoo compatibility and staging configuration first. The technical team should then deploy to the internal test URL, and jointly verify the complete customer journey.

- Run both paths against the same V8 baseline and compare checksums. Keep user edits separate.
- Install on a disposable Odoo.sh staging copy. Inspect booking.xml, calendar.event fields and resource line schema. Verify type followers, internal organizer permissions and event privacy. Confirm that one linked resource line is created and no duplicate CRM, messages or meeting links are generated.
- On desktop and mobile (360, 390, 768 and 1440 px), inspect both languages, RTL, English fallback, date controls, the floating CTA, full service names, large text and keyboard navigation. Test deep links and toggling language mid-form. Check all contact links use info@alareebict.com, the About CTA navigates internally to experiences, and no old website or /appointment/4 link is used. Try both 05 and 5, pasted +966, Arabic digits, and an international prefix.
- Check the 24-hour boundary to the second, Thursday/Friday rollover and month boundary. A 13:00 hold blocks 12:00–14:00 starts, leaving 11:00 and 15:00. A 15:00 session ends at 16:00. Confirm external same-type calendar blocks are respected.
- Concurrently request the same and adjacent hours from separate browsers. Expect one session, one opportunity and one receipt. Verify a retry with the same UUID. Confirm a conflict rolls back the entire transaction and returns no customer details.
- Verify newly followed internal staff receive an Odoo notification. Non-managers must not approve. Check blank/invalid links are rejected. Confirm in both languages and inspect the Teams URL, the ICS time and organizer in Outlook. Check the actual customer sender and that neither Odoo Discuss nor duplicate notifications are sent.
- Test before and after 09:00 Riyadh in a controlled test environment. Re-run the scheduled action, check one reminder only. Cancel and reschedule, check old reminder suppression, ICS cancellation, availability and new confirmation. Verify outgoing mail retention and retry policy.
- Verify proxy routing, private secret storage, rate limits, hosting-specific database routing, staging email isolation and a rollback rehearsal. Review consent, privacy notice and retention settings with the site owner before production.
