# AlareebICT V12 | Odoo 17 integration review
**Internal staging only · Review owner: Mohamed El-Turki · Website team: Rifat Rahman and Abdulmajeed Alshammari**

## 1. Purpose and scope

Please review the enclosed Odoo.sh 17 Enterprise addon against our actual staging database and appointment configuration **before** the website team enables live submissions on test.alareebict.com. The standalone HTML is an interactive preview only. The working integration uses the gateway and addon in this package. No production installation, production email or public launch is authorized.

The new website replaces the former product-demo booking flow with an **Advisory Discovery Session** (جلسة استكشافية استشارية). It stays inside the new bilingual website. No old website or old appointment link is used. The customer selects an AlareebICT service, date and time; the service is preselected from the corresponding website CTA or contact selection and can be changed. The booking is provisional until the team confirms. It is a meeting with the AlareebICT team, not a named consultant.

## 2. Review the implementation first

- Check the module dependencies (appointment, crm, mail), model fields, XML, ACLs and module installation/upgrade on the exact Odoo.sh 17 Enterprise build. The addon uses a dedicated alareeb.session model for pending and confirmed requests, a private alareeb.slot model for exclusive hourly holds, a CRM opportunity and a linked native calendar event on confirmation. Confirm the actual appointment resource and booking-line field names. Do not assume the adapter is correct without a real staging install.
- Configure a dedicated appointment type and one shared team resource. Confirm that appointment-type followers are stored as mail.followers for appointment.type and are internal users only. If the installed schema differs, adapt the follower and resource adapters before deployment. The internal followers receive the booking notification; only authorized managers confirm. Check organizer and company isolation, access rights, record rules and mail behavior.
- Review README_EN.md for the exact configuration, private gateway secret, appointment/follower settings, reminder scheduler and safe rollback. The V12 release intentionally retains the /api/alareeb/v11 and /alareeb11 transport contract and X-Booking-Client: 11. These are API identifiers, not the website release number.
- Confirm that the website host can reach the Odoo.sh staging database through a server-side same-origin gateway. No secret in browser, Git, or client-side code. Verify HTTPS, request limits, origin handling and private database routing. If hosting is static-only, implement an equivalent server-side relay; do not expose Odoo credentials. Disable direct public booking on the dedicated appointment type to avoid a second writer.

## 3. Agreed booking rules

| Requirement | Expected behavior |
|---|---|
| Session | Advisory Discovery Session, online via Microsoft Teams, 60 minutes |
| Working days | Sunday to Thursday, Asia/Riyadh (UTC+3) |
| Start times | 11:00, 12:00, 13:00, 14:00, 15:00; latest session finishes at 16:00 |
| Buffer | One hour after each session; no overlapping reserved windows. Example: holding 13:00 also prevents adjacent 12:00 and 14:00 starts, leaving 11:00 and 15:00 if otherwise free. |
| Lead time | Minimum rolling 24 hours, enforced server-side; no 24-hour instructional sentence shown |
| Capacity | One shared team; pending and confirmed requests reserve time |
| Data | Service, date/time, full name, email, international mobile, optional organization, role and additional notes |
| Phone | Saudi +966 default, searchable country/territory picker, normalized 05 and 5, also handles international prefixes and Arabic digits |
| Receipt | Provisional request; confirmation and Teams link follow by email |
| CRM | One opportunity per accepted request, linked back to the session |
| Internal notifications | Dedicated appointment type's internal followers |
| Customer email | support@alareebict.com, verified authorized sender and reply address; general website contact is info@alareebict.com |

## 4. Email and manual confirmation workflow

1. **Request received:** reserve the slot, create the CRM opportunity and notify followers. Queue one localized provisional receipt to the customer. No meeting link or confirmed invitation yet.
2. **Confirmation:** a manager checks team availability and creates a Microsoft Teams meeting manually, without sending a duplicate invitation to the client. The manager pastes the Teams link into the Odoo Manage Session wizard and confirms. The addon creates the linked calendar event and queues the localized confirmation email with the Teams link and calendar invitation (ICS). The customer is told that the Teams link is sent once the session is confirmed. No Microsoft Graph/automatic Teams provisioning is included.
3. **Reminder:** queue one reminder on the day of the confirmed session at 09:00 Riyadh (06:00 UTC), not an hour before the session. Cron runs at five-minute intervals and sends within the 09:00–09:59 window. If confirmed after 09:00, confirmation is sufficient. If the window is missed, monitor and investigate rather than send an unexpected late reminder. Validate queue latency and actual inbox delivery.

Verify that Odoo's native appointment, calendar or external calendar sync does not send duplicate emails or generate a conflicting meeting link. Test cancellation and rescheduling with the linked event, reservation, ICS and old reminder suppression. Microsoft Teams meeting changes remain a manual staff responsibility.

## 5. End-to-end staging acceptance

Use disposable records, controlled time and test email addresses in an isolated staging database and mail catcher. Do not send real customer mail.

- [ ] Mohamed: Odoo.sh install/upgrade succeeds; verify schema, followers, ACLs, resource/calendar conflicts and queue.
- [ ] Website team: apply cumulative V8 → V12 update or full handoff on a review branch; reconcile hosting settings and existing repository changes.
- [ ] Verify all bilingual pages and green booking CTAs, preselection from each service/contact, mobile layout, RTL, country search by code/name, prefix updates, close controls, validation and language switching.
- [ ] Real HTTPS gateway returns actual available times, rejects invalid or too-early inputs and never returns personal information.
- [ ] Separate simultaneous requests for the same or adjacent slot cannot both succeed; retry with same key does not duplicate booking, CRM or receipt. Test calendar conflicts, holiday blocks, timezones and unknown gateway outcomes.
- [ ] Submit a test request in each language. Confirm the CRM record, pending state, hold, follower notifications, provisional email and contact details.
- [ ] Approver confirms with a valid Teams link. Confirm calendar event and test inbox receive the correct localized confirmation and ICS; test invalid link and unauthorized approver.
- [ ] Run the controlled 09:00 reminder, repeat the scheduled action and verify exact-once queueing as well as actual inbox delivery.
- [ ] Cancel/reschedule and repeat booking; verify holds, calendars, Teams process and customer email.
- [ ] Jointly review the full journey on https://test.alareebict.com/ (desktop/mobile, Arabic/English). Record results and defects, verify privacy/retention, rollback and access controls.

## 6. Sign-off

Mohamed: Odoo compatibility, configuration and integration review ______

Rifat / Abdulmajeed: website and gateway review ______

Joint end-to-end test and business approval ______

Only after written internal approval should a separate production migration plan be considered. Keep staging noindex and access-restricted; do not point the official site at this candidate.

**Validation status:** Local frontend, logic and packaging tests are not evidence of a successful Odoo.sh installation or real mail delivery. This is a review candidate. Confirm the actual staging database, endpoint, resource mapping, outbound sender and cron execution before any production decision.
